import { getPool, isDbConfigured } from "./_lib/db.js";
import { isCloudinaryConfigured } from "./_lib/cloudinary.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const dbConfigured = isDbConfigured();
  const cloudinaryConfigured = isCloudinaryConfigured();
  let dbConnected = false;

  if (dbConfigured) {
    try {
      const pool = await getPool();
      await pool.query("SELECT 1");
      dbConnected = true;
    } catch {
      dbConnected = false;
    }
  }

  return res.status(200).json({
    ok: true,
    dbConfigured,
    dbConnected,
    mongoConnected: dbConnected, // legacy alias used by frontend
    cloudinaryConfigured,
  });
}
