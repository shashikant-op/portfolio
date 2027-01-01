import { connectDB, isMongoConfigured } from "../_lib/db.js";
import { Letter } from "../_lib/models.js";
import { isAdminRequest, readJsonBody, requireAdmin } from "../_lib/auth.js";
import { estimateReadTime, slugify } from "../../src/data/letters.js";

export default async function handler(req, res) {
  if (!isMongoConfigured()) {
    return res
      .status(503)
      .json({ error: "MONGODB_URI is not configured on the server." });
  }

  try {
    await connectDB();

    if (req.method === "GET") {
      const admin = isAdminRequest(req);
      const filter = admin ? {} : { status: { $ne: "draft" } };
      const [docs, totalCount] = await Promise.all([
        Letter.find(filter).sort({ date: -1, createdAt: -1 }),
        Letter.countDocuments(),
      ]);
      return res.status(200).json({
        letters: docs.map((d) => d.toJSON()),
        totalCount,
      });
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
      while (await Letter.exists({ slug: finalSlug })) {
        finalSlug = `${baseSlug}-${counter++}`;
      }

      const isFeatured = Boolean(body.isFeatured);
      if (isFeatured) {
        await Letter.updateMany({}, { $set: { isFeatured: false } });
      }

      const created = await Letter.create({
        slug: finalSlug,
        title,
        subtitle: String(body.subtitle || "").trim(),
        excerpt: String(body.excerpt || body.subtitle || "").trim(),
        category: String(body.category || "Essays").trim(),
        author: String(body.author || "Shashikant Sharma").trim(),
        date: body.date || new Date().toISOString().slice(0, 10),
        readTime:
          String(body.readTime || "").trim() || estimateReadTime(body.content),
        coverImage: String(body.coverImage || ""),
        coverPublicId: String(body.coverPublicId || ""),
        isFeatured,
        isPopular: Boolean(body.isPopular),
        status: body.status === "draft" ? "draft" : "published",
        likes: 0,
        views: 0,
        comments: [],
        content: String(body.content || ""),
      });

      return res.status(201).json({ letter: created.toJSON() });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API /api/letters error:", err);
    return res.status(500).json({ error: err.message || "Database error" });
  }
}
