import mongoose from "mongoose";

const cached = globalThis._shashiMongoose || { conn: null, promise: null };
globalThis._shashiMongoose = cached;

export function getMongoUri() {
  return (process.env.MONGODB_URI || process.env.MONGO_URI || "").trim();
}

export function isMongoConfigured() {
  const uri = getMongoUri();
  return Boolean(uri && !uri.includes("your_mongodb"));
}

export async function connectDB() {
  const uri = getMongoUri();
  if (!isMongoConfigured()) {
    throw new Error("MONGODB_URI (or MONGO_URI) is not configured.");
  }

  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(uri, {
        bufferCommands: false,
        maxPoolSize: 5,
        serverSelectionTimeoutMS: 8000,
      })
      .then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }

  return cached.conn;
}
