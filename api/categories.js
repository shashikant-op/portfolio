import { getPool, isDbConfigured } from "./_lib/db.js";
import { readJsonBody, requireAdmin } from "./_lib/auth.js";
import { DEFAULT_CATEGORIES } from "../src/data/letters.js";

const CATEGORIES_KEY = "categories";

async function getCategoriesList(pool) {
  const [rows] = await pool.query(
    "SELECT setting_value FROM settings WHERE setting_key = ? LIMIT 1",
    [CATEGORIES_KEY]
  );
  if (rows.length === 0) return DEFAULT_CATEGORIES;
  try {
    const parsed = JSON.parse(rows[0].setting_value);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : DEFAULT_CATEGORIES;
  } catch {
    return DEFAULT_CATEGORIES;
  }
}

export default async function handler(req, res) {
  if (!isDbConfigured()) {
    return res
      .status(503)
      .json({ error: "Database environment variables are not configured." });
  }

  try {
    const pool = await getPool();

    if (req.method === "GET") {
      const categories = await getCategoriesList(pool);
      return res.status(200).json({ categories });
    }

    if (req.method === "POST") {
      if (!requireAdmin(req, res)) return;
      const body = await readJsonBody(req);
      const name = String(body.name || "").trim();
      if (!name) {
        return res.status(400).json({ error: "Category name is required." });
      }

      const current = await getCategoriesList(pool);
      if (current.some((c) => c.toLowerCase() === name.toLowerCase())) {
        return res.status(200).json({ ok: false, categories: current });
      }

      const updated = [...current, name];
      await pool.query(
        `INSERT INTO settings (setting_key, setting_value)
         VALUES (?, ?)
         ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        [CATEGORIES_KEY, JSON.stringify(updated)]
      );
      return res.status(201).json({ ok: true, categories: updated });
    }

    if (req.method === "DELETE") {
      if (!requireAdmin(req, res)) return;
      const name = String(req.query?.name || "").trim();
      const current = await getCategoriesList(pool);
      const updated = current.filter((c) => c !== name);
      if (updated.length === 0) {
        return res
          .status(400)
          .json({ error: "At least one category must remain." });
      }
      await pool.query(
        `INSERT INTO settings (setting_key, setting_value)
         VALUES (?, ?)
         ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
        [CATEGORIES_KEY, JSON.stringify(updated)]
      );
      return res.status(200).json({ ok: true, categories: updated });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API /api/categories error:", err);
    return res.status(500).json({ error: err.message || "Database error" });
  }
}
