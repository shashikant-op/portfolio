import mongoose from "mongoose";
import { connectDB, isMongoConfigured } from "../_lib/db.js";
import { Letter } from "../_lib/models.js";
import { isAdminRequest, readJsonBody, requireAdmin } from "../_lib/auth.js";
import { getCloudinary, isCloudinaryConfigured } from "../_lib/cloudinary.js";
import { estimateReadTime, slugify } from "../../src/data/letters.js";

async function findByIdOrSlug(idOrSlug) {
  if (mongoose.Types.ObjectId.isValid(idOrSlug)) {
    const byId = await Letter.findById(idOrSlug);
    if (byId) return byId;
  }
  return Letter.findOne({ slug: idOrSlug });
}

export default async function handler(req, res) {
  if (!isMongoConfigured()) {
    return res
      .status(503)
      .json({ error: "MONGODB_URI is not configured on the server." });
  }

  const { id } = req.query;
  if (!id || typeof id !== "string") {
    return res.status(400).json({ error: "Missing letter id or slug." });
  }

  try {
    await connectDB();

    if (req.method === "GET") {
      const letter = await findByIdOrSlug(id);
      if (!letter || (letter.status === "draft" && !isAdminRequest(req))) {
        return res.status(404).json({ error: "Letter not found." });
      }
      return res.status(200).json({ letter: letter.toJSON() });
    }

    if (req.method === "PATCH") {
      const body = await readJsonBody(req);
      const letter = await findByIdOrSlug(id);
      if (!letter) {
        return res.status(404).json({ error: "Letter not found." });
      }

      if (body.action === "like") {
        letter.likes = (letter.likes || 0) + 1;
        await letter.save();
        return res.status(200).json({ letter: letter.toJSON() });
      }
      if (body.action === "unlike") {
        letter.likes = Math.max(0, (letter.likes || 0) - 1);
        await letter.save();
        return res.status(200).json({ letter: letter.toJSON() });
      }
      if (body.action === "view") {
        letter.views = (letter.views || 0) + 1;
        await letter.save();
        return res.status(200).json({ views: letter.views });
      }
      if (body.action === "comment") {
        const text = String(body.text || "").trim();
        if (!text) {
          return res.status(400).json({ error: "Comment text is required." });
        }
        const comment = {
          id: `c-${Date.now()}`,
          author: String(body.author || "Anonymous Reader").trim().slice(0, 80),
          date: new Date().toISOString().slice(0, 10),
          text: text.slice(0, 1500),
        };
        letter.comments.push(comment);
        await letter.save();
        return res.status(200).json({ letter: letter.toJSON(), comment });
      }

      if (!requireAdmin(req, res)) return;

      if (body.isFeatured === true) {
        await Letter.updateMany(
          { _id: { $ne: letter._id } },
          { $set: { isFeatured: false } }
        );
      }

      const allowed = [
        "title",
        "subtitle",
        "excerpt",
        "category",
        "author",
        "date",
        "readTime",
        "coverImage",
        "coverPublicId",
        "isFeatured",
        "isPopular",
        "status",
        "content",
      ];
      for (const field of allowed) {
        if (field in body) {
          letter[field] = body[field];
        }
      }

      if (body.slug) {
        const candidate = slugify(body.slug);
        if (candidate && candidate !== letter.slug) {
          const exists = await Letter.exists({
            slug: candidate,
            _id: { $ne: letter._id },
          });
          if (!exists) letter.slug = candidate;
        }
      }

      if (!body.readTime && body.content !== undefined) {
        letter.readTime = estimateReadTime(letter.content);
      }

      await letter.save();
      return res.status(200).json({ letter: letter.toJSON() });
    }

    if (req.method === "DELETE") {
      if (!requireAdmin(req, res)) return;

      const letter = await findByIdOrSlug(id);
      if (!letter) {
        return res.status(404).json({ error: "Letter not found." });
      }

      if (letter.coverPublicId && isCloudinaryConfigured()) {
        try {
          const cloudinary = getCloudinary();
          await cloudinary.uploader.destroy(letter.coverPublicId);
        } catch (err) {
          console.warn("Cloudinary cleanup warning:", err.message);
        }
      }

      await letter.deleteOne();
      return res.status(200).json({ ok: true, id: String(letter._id) });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API /api/letters/[id] error:", err);
    return res.status(500).json({ error: err.message || "Database error" });
  }
}
