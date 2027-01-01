import { formatLetterRow, getPool, isDbConfigured } from "./_lib/db.js";
import { requireAdmin } from "./_lib/auth.js";
import {
  DEFAULT_CATEGORIES,
  INITIAL_LETTERS,
  INITIAL_SUBSCRIBERS,
} from "../src/data/letters.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!requireAdmin(req, res)) return;

  if (!isDbConfigured()) {
    return res
      .status(503)
      .json({ error: "Database environment variables are not configured." });
  }

  try {
    const pool = await getPool();

    let insertedLetters = 0;
    for (const item of INITIAL_LETTERS) {
      const [exists] = await pool.query(
        "SELECT id FROM letters WHERE slug = ? LIMIT 1",
        [item.slug]
      );
      if (exists.length === 0) {
        await pool.query(
          `INSERT INTO letters
            (id, slug, title, subtitle, excerpt, category, author, date, read_time, cover_image, cover_public_id, is_featured, is_popular, status, likes, views, comments, content)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, '', ?, ?, ?, ?, ?, ?, ?)`,
          [
            item.id,
            item.slug,
            item.title,
            item.subtitle || "",
            item.excerpt || "",
            item.category || "Essays",
            item.author || "Shashikant Sharma",
            item.date,
            item.readTime || "5 min read",
            item.coverImage || "",
            item.isFeatured ? 1 : 0,
            item.isPopular ? 1 : 0,
            item.status === "draft" ? "draft" : "published",
            Number(item.likes || 0),
            Number(item.views || 0),
            JSON.stringify(item.comments || []),
            item.content || "",
          ]
        );
        insertedLetters++;
      }
    }

    await pool.query(
      `INSERT IGNORE INTO settings (setting_key, setting_value) VALUES ('categories', ?)`,
      [JSON.stringify(DEFAULT_CATEGORIES)]
    );

    let insertedSubscribers = 0;
    for (const sub of INITIAL_SUBSCRIBERS) {
      const [exists] = await pool.query(
        "SELECT id FROM subscribers WHERE email = ? LIMIT 1",
        [sub.email]
      );
      if (exists.length === 0) {
        await pool.query(
          "INSERT INTO subscribers (id, email, joined_at) VALUES (?, ?, ?)",
          [sub.id, sub.email, sub.joinedAt]
        );
        insertedSubscribers++;
      }
    }

    const [rows] = await pool.query(
      "SELECT * FROM letters ORDER BY date DESC, created_at DESC"
    );
    return res.status(200).json({
      ok: true,
      insertedLetters,
      insertedSubscribers,
      letters: rows.map(formatLetterRow),
    });
  } catch (err) {
    console.error("API /api/seed error:", err);
    return res.status(500).json({ error: err.message || "Seed failed" });
  }
}
