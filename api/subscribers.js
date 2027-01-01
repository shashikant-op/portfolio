import { connectDB, isMongoConfigured } from "./_lib/db.js";
import { Subscriber } from "./_lib/models.js";
import { readJsonBody, requireAdmin } from "./_lib/auth.js";

export default async function handler(req, res) {
  if (!isMongoConfigured()) {
    return res
      .status(503)
      .json({ error: "MONGODB_URI is not configured on the server." });
  }

  try {
    await connectDB();

    if (req.method === "GET") {
      if (!requireAdmin(req, res)) return;
      const subscribers = await Subscriber.find().sort({ createdAt: -1 });
      return res.status(200).json({ subscribers });
    }

    if (req.method === "POST") {
      const body = await readJsonBody(req);
      const email = String(body.email || "").trim().toLowerCase();
      if (!email || !email.includes("@")) {
        return res
          .status(400)
          .json({ ok: false, message: "Please enter a valid email address." });
      }

      const existing = await Subscriber.findOne({ email });
      if (existing) {
        return res.status(200).json({
          ok: true,
          already: true,
          message: "You are already subscribed.",
          subscriber: existing.toJSON(),
        });
      }

      const created = await Subscriber.create({
        email,
        joinedAt: new Date().toISOString().slice(0, 10),
      });

      return res.status(201).json({
        ok: true,
        message: "Welcome aboard! You're subscribed to Letters.",
        subscriber: created.toJSON(),
      });
    }

    if (req.method === "DELETE") {
      if (!requireAdmin(req, res)) return;
      const id = req.query?.id;
      if (!id) {
        return res.status(400).json({ error: "Subscriber id is required." });
      }
      await Subscriber.findByIdAndDelete(id);
      return res.status(200).json({ ok: true, id });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API /api/subscribers error:", err);
    return res.status(500).json({ error: err.message || "Database error" });
  }
}
