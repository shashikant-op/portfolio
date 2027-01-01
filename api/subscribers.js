import crypto from "crypto";
import { getPool, isDbConfigured } from "./_lib/db.js";
import { readJsonBody, requireAdmin } from "./_lib/auth.js";

function formatSub(row) {
  return {
    id: row.id,
    email: row.email,
    joinedAt: row.joined_at,
  };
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
      if (!requireAdmin(req, res)) return;
      const [rows] = await pool.query(
        "SELECT * FROM subscribers ORDER BY created_at DESC"
      );
      return res.status(200).json({ subscribers: rows.map(formatSub) });
    }

    if (req.method === "POST") {
      const body = await readJsonBody(req);
      const email = String(body.email || "").trim().toLowerCase();
      if (!email || !email.includes("@")) {
        return res
          .status(400)
          .json({ ok: false, message: "Please enter a valid email address." });
      }

      const [existing] = await pool.query(
        "SELECT * FROM subscribers WHERE email = ? LIMIT 1",
        [email]
      );
      if (existing.length > 0) {
        return res.status(200).json({
          ok: true,
          already: true,
          message: "You are already subscribed.",
          subscriber: formatSub(existing[0]),
        });
      }

      const id = `sub-${crypto.randomUUID().slice(0, 12)}`;
      const joinedAt = new Date().toISOString().slice(0, 10);
      await pool.query(
        "INSERT INTO subscribers (id, email, joined_at) VALUES (?, ?, ?)",
        [id, email, joinedAt]
      );
      return res.status(201).json({
        ok: true,
        message: "Welcome aboard! You're subscribed to Letters.",
        subscriber: { id, email, joinedAt },
      });
    }

    if (req.method === "DELETE") {
      if (!requireAdmin(req, res)) return;
      const id = req.query?.id;
      if (!id) {
        return res.status(400).json({ error: "Subscriber id is required." });
      }
      await pool.query("DELETE FROM subscribers WHERE id = ?", [id]);
      return res.status(200).json({ ok: true, id });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API /api/subscribers error:", err);
    return res.status(500).json({ error: err.message || "Database error" });
  }
}
