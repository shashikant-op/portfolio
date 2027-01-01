import crypto from "crypto";

function getConfiguredAdminPassword() {
  return (
    process.env.ADMIN_PASSWORD ||
    process.env.VITE_ADMIN_PASSWORD ||
    "shashi2026"
  );
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a || ""), "utf8");
  const bufB = Buffer.from(String(b || ""), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function extractAdminPassword(req) {
  const header = req.headers?.["x-admin-password"];
  if (typeof header === "string" && header.trim()) {
    return header.trim();
  }
  const auth = req.headers?.authorization;
  if (typeof auth === "string" && auth.toLowerCase().startsWith("bearer ")) {
    return auth.slice(7).trim();
  }
  return "";
}

export function isAdminRequest(req) {
  const provided = extractAdminPassword(req);
  if (!provided) return false;
  return safeEqual(provided, getConfiguredAdminPassword());
}

export function verifyPassword(candidate) {
  if (!candidate) return false;
  return safeEqual(String(candidate).trim(), getConfiguredAdminPassword());
}

export function requireAdmin(req, res) {
  if (!isAdminRequest(req)) {
    res.status(401).json({ error: "Unauthorized. Valid admin passcode required." });
    return false;
  }
  return true;
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === "object") {
    return req.body;
  }
  if (typeof req.body === "string" && req.body.trim()) {
    return JSON.parse(req.body);
  }
  return {};
}
