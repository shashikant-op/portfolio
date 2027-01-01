import { readJsonBody, requireAdmin } from "./_lib/auth.js";
import { getCloudinary, isCloudinaryConfigured } from "./_lib/cloudinary.js";

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "8mb",
    },
  },
};

export default async function handler(req, res) {
  if (!requireAdmin(req, res)) return;

  if (!isCloudinaryConfigured()) {
    return res.status(503).json({
      error:
        "Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
    });
  }

  try {
    const cloudinary = getCloudinary();

    if (req.method === "POST") {
      const body = await readJsonBody(req);
      const image = body.image;
      if (!image || typeof image !== "string") {
        return res.status(400).json({ error: "Missing image data." });
      }

      const folder = process.env.CLOUDINARY_FOLDER || "shashi-portfolio/letters";
      const result = await cloudinary.uploader.upload(image, {
        folder,
        resource_type: "image",
        transformation: [
          { width: 1600, crop: "limit" },
          { quality: "auto", fetch_format: "auto" },
        ],
      });

      return res.status(200).json({
        url: result.secure_url,
        publicId: result.public_id,
      });
    }

    if (req.method === "DELETE") {
      const body = await readJsonBody(req);
      const publicId = body.publicId || req.query?.publicId;
      if (!publicId) {
        return res.status(400).json({ error: "Missing publicId." });
      }
      await cloudinary.uploader.destroy(String(publicId));
      return res.status(200).json({ ok: true });
    }

    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    console.error("API /api/upload error:", err);
    return res.status(500).json({ error: err.message || "Upload failed" });
  }
}
