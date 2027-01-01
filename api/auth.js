import { readJsonBody, verifyPassword } from "./_lib/auth.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const body = await readJsonBody(req);
    if (!verifyPassword(body.password)) {
      return res.status(401).json({ ok: false, error: "Incorrect passcode." });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(400).json({ ok: false, error: err.message });
  }
}
