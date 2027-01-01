import { connectDB, isMongoConfigured } from "./_lib/db.js";
import { Letter, Setting, Subscriber } from "./_lib/models.js";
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

  if (!isMongoConfigured()) {
    return res
      .status(503)
      .json({ error: "MONGODB_URI is not configured on the server." });
  }

  try {
    await connectDB();

    let insertedLetters = 0;
    for (const item of INITIAL_LETTERS) {
      const exists = await Letter.exists({ slug: item.slug });
      if (!exists) {
        await Letter.create({
          slug: item.slug,
          title: item.title,
          subtitle: item.subtitle,
          excerpt: item.excerpt,
          category: item.category,
          author: item.author,
          date: item.date,
          readTime: item.readTime,
          coverImage: item.coverImage,
          coverPublicId: "",
          isFeatured: item.isFeatured,
          isPopular: item.isPopular,
          status: item.status,
          likes: item.likes,
          views: item.views,
          comments: item.comments || [],
          content: item.content,
        });
        insertedLetters++;
      }
    }

    await Setting.findOneAndUpdate(
      { key: "categories" },
      { $setOnInsert: { value: DEFAULT_CATEGORIES } },
      { upsert: true }
    );

    let insertedSubscribers = 0;
    for (const sub of INITIAL_SUBSCRIBERS) {
      const exists = await Subscriber.exists({ email: sub.email });
      if (!exists) {
        await Subscriber.create({ email: sub.email, joinedAt: sub.joinedAt });
        insertedSubscribers++;
      }
    }

    const letters = await Letter.find().sort({ date: -1, createdAt: -1 });
    return res.status(200).json({
      ok: true,
      insertedLetters,
      insertedSubscribers,
      letters,
    });
  } catch (err) {
    console.error("API /api/seed error:", err);
    return res.status(500).json({ error: err.message || "Seed failed" });
  }
}
