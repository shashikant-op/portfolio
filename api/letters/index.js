import crypto from "crypto";
import { formatLetterRow, getPool, isDbConfigured } from "../_lib/db.js";
import { isAdminRequest, readJsonBody, requireAdmin } from "../_lib/auth.js";
import { estimateReadTime, slugify } from "../../src/data/letters.js";

export default async function handler(req, res) {
  if (!isDbConfigured()) {
    return res
      .status(503)
      .json({ error: "Database environment variables are not configured." });
  }

  try {
    const pool = await getPool();

    if (req.method === "GET") {
      const admin = isAdminRequest(req);
      const [rows] = admin
        ? await pool.query(
            "SELECT * FROM letters ORDER BY date DESC, created_at DESC"
          )
        : await pool.query(
            "SELECT * FROM letters WHERE status != 'draft' ORDER BY date DESC, created_at DESC"
          );
      return res.status(200).json({ letters: rows.map(formatLetterRow) });
    }

    if (req.method === "POST") {
      if (!requireAdmin(req, res)) return;

      const body = await readJsonBody(req);
      const title = String(body.title || "").trim();
      if (!title) {
        return res.status(400).json({ error: "Article title is required." });
      }

      const baseSlug = slugify(body.slug || title) || `letter-${Date.now()}`;
      let finalSlug = baseSlug;
      let counter = 2;
      while (true) {
        const [exists] = await pool.query(
          "SELECT id FROM letters WHERE slug = ? LIMIT 1",
          [finalSlug]
        );
        if (exists.length === 0) break;
        finalSlug = `${baseSlug}-${counter++}`;
      }

      const isFeatured = Boolean(body.isFeatured);
      if (isFeatured) {
        await pool.query("UPDATE letters SET is_featured = 0");
      }

      const id = `letter-${crypto.randomUUID().slice(0, 12)}`;
      const date = body.date || new Date().toISOString().slice(0, 10);
      const readTime =
        String(body.readTime || "").trim() || estimateReadTime(body.content);
      const status = body.status === "draft" ? "draft" : "published";

      await pool.query(
        `INSERT INTO letters
          (id, slug, title, subtitle, excerpt, category, author, date, read_time, cover_image, cover_public_id, is_featured, is_popular, status, likes, views, comments, content)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, '[]', ?)`,
        [
          id,
          finalSlug,
          title,
          String(body.subtitle || "").trim(),
          String(body.excerpt || body.subtitle || "").trim(),
          String(body.category || "Essays").trim(),
          String(body.author || "Shashikant Sharma").trim(),
          date,
          readTime,
          String(body.coverImage || ""),
          String(body.coverPublicId || ""),
          isFeatured ? 1 : 0,
          body.isPopular ? 1 : 0,
          status,
          String(body.content || ""),
        ]
      );

      const [rows] = await pool.query("SELECT * FROM letters WHERE id = ?", [id]);
      return res.status(201).json({ letter: formatLetterRow(rows[0]) });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API /api/letters error:", err);
    return res.status(500).json({ error: err.message || "Database error" });
  }
}
