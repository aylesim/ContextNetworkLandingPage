import nodemailer from "nodemailer";

const MAX_NAME = 200;
const MAX_EMAIL = 320;
const MAX_MESSAGE = 5000;

const RATE_WINDOW_MS = 60_000;

/**
 * Coarse in-memory throttle. Vercel functions are not guaranteed to be reused,
 * so this only blunts trivial bursts; it is not a security control.
 */
const recent = new Map();

function tooManyAttempts(key) {
  const now = Date.now();
  const last = recent.get(key) || 0;
  if (now - last < RATE_WINDOW_MS) return true;
  recent.set(key, now);
  if (recent.size > 500) recent.clear();
  return false;
}

function text(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ ok: false, error: "method_not_allowed" });
  }

  let body = request.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      body = Object.fromEntries(new URLSearchParams(body));
    }
  }
  if (!body || typeof body !== "object") body = {};

  // Honeypot: a real person never fills this in.
  if (text(body.company, 100)) {
    return response.status(200).json({ ok: true });
  }

  const name = text(body.name, MAX_NAME);
  const email = text(body.email, MAX_EMAIL);
  const message = text(body.message, MAX_MESSAGE);

  const errors = [];
  if (!name) errors.push("name");
  if (!isEmail(email)) errors.push("email");
  if (message.length < 2) errors.push("message");
  if (errors.length) {
    return response.status(400).json({ ok: false, error: "invalid", fields: errors });
  }

  const forwarded = request.headers["x-forwarded-for"];
  const key = (Array.isArray(forwarded) ? forwarded[0] : forwarded || "").split(",")[0].trim() || "unknown";
  if (tooManyAttempts(key)) {
    return response.status(429).json({ ok: false, error: "rate_limited" });
  }

  const user = process.env.ZOHO_SMTP_USER;
  const pass = process.env.ZOHO_SMTP_PASS;
  if (!user || !pass) {
    // Misconfiguration, not the visitor's fault. No content in the logs.
    console.error("contact: ZOHO_SMTP_USER or ZOHO_SMTP_PASS is missing");
    return response.status(500).json({ ok: false, error: "unavailable" });
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.zoho.eu",
    port: 465,
    secure: true,
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: user,
      to: process.env.CONTACT_TO || user,
      replyTo: email,
      subject: `Website contact: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    });
  } catch {
    // Never log the message body or the address.
    console.error("contact: sending failed");
    return response.status(502).json({ ok: false, error: "send_failed" });
  }

  return response.status(200).json({ ok: true });
}
