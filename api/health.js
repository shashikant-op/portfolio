import { connectDB, isMongoConfigured } from "./_lib/db.js";
import { isCloudinaryConfigured } from "./_lib/cloudinary.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const dbConfigured = isMongoConfigured();
  const cloudinaryConfigured = isCloudinaryConfigured();
  let dbConnected = false;
  let dbError = null;

  if (dbConfigured) {
    try {
      await connectDB();
      dbConnected = true;
    } catch (err) {
      dbConnected = false;
      dbError = err?.message || "Failed to connect to MongoDB.";
    }
  }

  return res.status(200).json({
    ok: true,
    dbConfigured,
    dbConnected,
    mongoConnected: dbConnected,
    cloudinaryConfigured,
    ...(dbError ? { dbError } : {}),
  });
}
