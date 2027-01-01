import { formatLetterRow, getPool, isDbConfigured } from "../_lib/db.js";
import { isAdminRequest, readJsonBody, requireAdmin } from "../_lib/auth.js";
import { getCloudinary, isCloudinaryConfigured } from "../_lib/cloudinary.js";
import { estimateReadTime, slugify } from "../../src/data/letters.js";

async function findByIdOrSlug(pool, idOrSlug) {
  const [rows] = await pool.query(
    "SELECT * FROM letters WHERE id = ? OR slug = ? LIMIT 1",
    [idOrSlug, idOrSlug]
  );
  return rows[0] || null;
}

export default async function handler(req, res) {
  if (!isDbConfigured()) {
    return res
      .status(503)
      .json({ error: "Database environment variables are not configured." });
  }

  const { id } = req.query;
  if (!id || typeof id !== "string") {
    return res.status(400).json({ error: "Missing letter id or slug." });
  }

  try {
    const pool = await getPool();

    if (req.method === "GET") {
      const row = await findByIdOrSlug(pool, id);
      if (!row || (row.status === "draft" && !isAdminRequest(req))) {
        return res.status(404).json({ error: "Letter not found." });
      }
      return res.status(200).json({ letter: formatLetterRow(row) });
    }

    if (req.method === "PATCH") {
      const body = await readJsonBody(req);
      const row = await findByIdOrSlug(pool, id);
      if (!row) {
        return res.status(404).json({ error: "Letter not found." });
      }

      // Public engagement actions
      if (body.action === "like") {
        await pool.query("UPDATE letters SET likes = likes + 1 WHERE id = ?", [
          row.id,
        ]);
        const [updated] = await pool.query(
          "SELECT * FROM letters WHERE id = ?",
          [row.id]
        );
        return res.status(200).json({ letter: formatLetterRow(updated[0]) });
      }
      if (body.action === "unlike") {
        await pool.query(
          "UPDATE letters SET likes = GREATEST(0, likes - 1) WHERE id = ?",
          [row.id]
        );
        const [updated] = await pool.query(
          "SELECT * FROM letters WHERE id = ?",
          [row.id]
        );
        return res.status(200).json({ letter: formatLetterRow(updated[0]) });
      }
      if (body.action === "view") {
        await pool.query("UPDATE letters SET views = views + 1 WHERE id = ?", [
          row.id,
        ]);
        return res.status(200).json({ views: Number(row.views || 0) + 1 });
      }
      if (body.action === "comment") {
        const text = String(body.text || "").trim();
        if (!text) {
          return res.status(400).json({ error: "Comment text is required." });
        }
        const letter = formatLetterRow(row);
        const comment = {
          id: `c-${Date.now()}`,
          author: String(body.author || "Anonymous Reader").trim().slice(0, 80),
          date: new Date().toISOString().slice(0, 10),
          text: text.slice(0, 1500),
        };
        const nextComments = [...(letter.comments || []), comment];
        await pool.query("UPDATE letters SET comments = ? WHERE id = ?", [
          JSON.stringify(nextComments),
          row.id,
        ]);
        const [updated] = await pool.query(
          "SELECT * FROM letters WHERE id = ?",
          [row.id]
        );
        return res
          .status(200)
          .json({ letter: formatLetterRow(updated[0]), comment });
      }

      // Admin updates
      if (!requireAdmin(req, res)) return;

      if (body.isFeatured === true) {
        await pool.query(
          "UPDATE letters SET is_featured = 0 WHERE id != ?",
          [row.id]
        );
      }

      const current = formatLetterRow(row);
      let nextSlug = current.slug;
      if (body.slug) {
        const candidate = slugify(body.slug);
        if (candidate && candidate !== current.slug) {
          const [exists] = await pool.query(
            "SELECT id FROM letters WHERE slug = ? AND id != ? LIMIT 1",
            [candidate, row.id]
          );
          if (exists.length === 0) nextSlug = candidate;
        }
      }

      const nextContent =
        body.content !== undefined ? String(body.content) : current.content;
      const nextReadTime =
        body.readTime ||
        (body.content !== undefined
          ? estimateReadTime(nextContent)
          : current.readTime);

      await pool.query(
        `UPDATE letters SET
          slug = ?,
          title = ?,
          subtitle = ?,
          excerpt = ?,
          category = ?,
          author = ?,
          date = ?,
          read_time = ?,
          cover_image = ?,
          cover_public_id = ?,
          is_featured = ?,
          is_popular = ?,
          status = ?,
          content = ?
         WHERE id = ?`,
        [
          nextSlug,
          body.title !== undefined ? String(body.title).trim() : current.title,
          body.subtitle !== undefined
            ? String(body.subtitle).trim()
            : current.subtitle,
          body.excerpt !== undefined
            ? String(body.excerpt).trim()
            : current.excerpt,
          body.category !== undefined
            ? String(body.category).trim()
            : current.category,
          body.author !== undefined
            ? String(body.author).trim()
            : current.author,
          body.date !== undefined ? body.date : current.date,
          nextReadTime,
          body.coverImage !== undefined
            ? String(body.coverImage)
            : current.coverImage,
          body.coverPublicId !== undefined
            ? String(body.coverPublicId)
            : current.coverPublicId,
          body.isFeatured !== undefined
            ? body.isFeatured
              ? 1
              : 0
            : current.isFeatured
            ? 1
            : 0,
          body.isPopular !== undefined
            ? body.isPopular
              ? 1
              : 0
            : current.isPopular
            ? 1
            : 0,
          body.status !== undefined
            ? body.status === "draft"
              ? "draft"
              : "published"
            : current.status,
          nextContent,
          row.id,
        ]
      );

      const [updated] = await pool.query("SELECT * FROM letters WHERE id = ?", [
        row.id,
      ]);
      return res.status(200).json({ letter: formatLetterRow(updated[0]) });
    }

    if (req.method === "DELETE") {
      if (!requireAdmin(req, res)) return;

      const row = await findByIdOrSlug(pool, id);
      if (!row) {
        return res.status(404).json({ error: "Letter not found." });
      }

      if (row.cover_public_id && isCloudinaryConfigured()) {
        try {
          const cloudinary = getCloudinary();
          await cloudinary.uploader.destroy(row.cover_public_id);
        } catch (err) {
          console.warn("Cloudinary cleanup warning:", err.message);
        }
      }

      await pool.query("DELETE FROM letters WHERE id = ?", [row.id]);
      return res.status(200).json({ ok: true, id: row.id });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API /api/letters/[id] error:", err);
    return res.status(500).json({ error: err.message || "Database error" });
  }
}
