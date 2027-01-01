import { connectDB, isMongoConfigured } from "./_lib/db.js";
import { Setting } from "./_lib/models.js";
import { readJsonBody, requireAdmin } from "./_lib/auth.js";
import { DEFAULT_CATEGORIES } from "../src/data/letters.js";

const CATEGORIES_KEY = "categories";

async function getCategoriesList() {
  const doc = await Setting.findOne({ key: CATEGORIES_KEY });
  if (!doc || !Array.isArray(doc.value) || doc.value.length === 0) {
    return DEFAULT_CATEGORIES;
  }
  return doc.value;
}

export default async function handler(req, res) {
  if (!isMongoConfigured()) {
    return res
      .status(503)
      .json({ error: "MONGODB_URI is not configured on the server." });
  }

  try {
    await connectDB();

    if (req.method === "GET") {
      const categories = await getCategoriesList();
      return res.status(200).json({ categories });
    }

    if (req.method === "POST") {
      if (!requireAdmin(req, res)) return;
      const body = await readJsonBody(req);
      const name = String(body.name || "").trim();
      if (!name) {
        return res.status(400).json({ error: "Category name is required." });
      }

      const current = await getCategoriesList();
      if (current.some((c) => c.toLowerCase() === name.toLowerCase())) {
        return res.status(200).json({ ok: false, categories: current });
      }

      const updated = [...current, name];
      await Setting.findOneAndUpdate(
        { key: CATEGORIES_KEY },
        { value: updated },
        { upsert: true, new: true }
      );
      return res.status(201).json({ ok: true, categories: updated });
    }

    if (req.method === "DELETE") {
      if (!requireAdmin(req, res)) return;
      const name = String(req.query?.name || "").trim();
      const current = await getCategoriesList();
      const updated = current.filter((c) => c !== name);
      if (updated.length === 0) {
        return res
          .status(400)
          .json({ error: "At least one category must remain." });
      }
      await Setting.findOneAndUpdate(
        { key: CATEGORIES_KEY },
        { value: updated },
        { upsert: true, new: true }
      );
      return res.status(200).json({ ok: true, categories: updated });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API /api/categories error:", err);
    return res.status(500).json({ error: err.message || "Database error" });
  }
}
