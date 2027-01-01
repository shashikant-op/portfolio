import { v2 as cloudinary } from "cloudinary";

function isRealValue(val) {
  const v = String(val || "").trim();
  return Boolean(v && !v.startsWith("your_"));
}

export function isCloudinaryConfigured() {
  return (
    isRealValue(process.env.CLOUDINARY_CLOUD_NAME) &&
    isRealValue(process.env.CLOUDINARY_API_KEY) &&
    isRealValue(process.env.CLOUDINARY_API_SECRET)
  );
}

export function getCloudinary() {
  if (!isCloudinaryConfigured()) {
    throw new Error(
      "Cloudinary is not configured. Set real CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET values."
    );
  }

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME.trim(),
    api_key: process.env.CLOUDINARY_API_KEY.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET.trim(),
    secure: true,
  });

  return cloudinary;
}
