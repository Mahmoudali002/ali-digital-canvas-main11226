/**
 * Contact form relay: Cloudflare Worker that takes a validated form POST and
 * delivers it to Telegram. The bot token lives only here, as a Worker secret,
 * so it is never shipped to the browser.
 *
 * Env:
 *   TELEGRAM_BOT_TOKEN  (secret)  bot token from @BotFather
 *   TELEGRAM_CHAT_ID    (var)     chat that receives the messages
 *   ALLOWED_ORIGINS     (var)     comma-separated origins allowed to post
 */

const LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 15,
  messageMax: 3000,
  minDwellMs: 1200,
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const recent = new Map();

function corsHeaders(origin, allowed) {
  const ok = allowed.includes(origin);
  return {
    "Access-Control-Allow-Origin": ok ? origin : allowed[0] || "null",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

function json(body, status, headers) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
  });
}

const clean = (value) =>
  typeof value === "string"
    ? value.replace(/\0/g, "").replace(/[\r\n\t]+/g, " ").replace(/\s{2,}/g, " ").trim()
    : "";

const escapeHtml = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function rateLimited(ip) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const hits = (recent.get(ip) || []).filter((t) => now - t < windowMs);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 500) recent.clear();
  return hits.length > 5;
}

export default {
  async fetch(request, env) {
    const allowed = String(env.ALLOWED_ORIGINS || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const origin = request.headers.get("Origin") || "";
    const headers = corsHeaders(origin, allowed);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== "POST") {
      return json({ ok: false, message: "Method not allowed" }, 405, headers);
    }
    if (allowed.length > 0 && !allowed.includes(origin)) {
      return json({ ok: false, message: "Origin not allowed" }, 403, headers);
    }

    let payload;
    try {
      payload = await request.json();
    } catch {
      return json({ ok: false, message: "Invalid JSON" }, 400, headers);
    }

    // Honeypot and bot-speed checks: silently accepted, never delivered.
    if (clean(payload.website)) {
      return json({ ok: true, id: "ignored" }, 200, headers);
    }
    const startedAt = Number(payload.startedAt);
    if (Number.isFinite(startedAt) && Date.now() - startedAt < LIMITS.minDwellMs) {
      return json({ ok: true, id: "ignored" }, 200, headers);
    }

    const fullName = clean(payload.fullName);
    const email = clean(payload.email);
    const subject = clean(payload.subject);
    const message = typeof payload.message === "string" ? payload.message.trim() : "";
    const locale = payload.locale === "ar" ? "ar" : "en";

    const fieldErrors = {};
    if (fullName.length < LIMITS.nameMin || fullName.length > LIMITS.nameMax) {
      fieldErrors.fullName = "fullNameLength";
    }
    if (email.length > LIMITS.emailMax || !EMAIL_PATTERN.test(email)) {
      fieldErrors.email = "emailInvalid";
    }
    if (subject.length < LIMITS.subjectMin || subject.length > LIMITS.subjectMax) {
      fieldErrors.subject = "subjectLength";
    }
    if (message.length < LIMITS.messageMin || message.length > LIMITS.messageMax) {
      fieldErrors.message = "messageLength";
    }
    if (Object.keys(fieldErrors).length > 0) {
      return json({ ok: false, fieldErrors }, 400, headers);
    }

    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    if (rateLimited(ip)) {
      return json({ ok: false, code: "RATE_LIMITED", retryAfterSeconds: 600 }, 429, headers);
    }

    const id = `c_${Date.now().toString(36)}`;
    const text = [
      "📩 رسالة جديدة من الموقع",
      "",
      `<b>الاسم:</b> ${escapeHtml(fullName)}`,
      `<b>الإيميل:</b> ${escapeHtml(email)}`,
      `<b>الموضوع:</b> ${escapeHtml(subject)}`,
      `<b>اللغة:</b> ${locale}`,
      "",
      escapeHtml(message).replace(/\n/g, "\n"),
      "",
      `<i>${new Date().toISOString()}</i>`,
    ].join("\n");

    const telegram = await fetch(
      `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: env.TELEGRAM_CHAT_ID,
          text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      },
    );

    if (!telegram.ok) {
      const detail = await telegram.text().catch(() => "");
      console.log("telegram_failed", telegram.status, detail.slice(0, 300));
      return json({ ok: false, message: "Delivery failed" }, 502, headers);
    }

    return json({ ok: true, mode: "delivered", id }, 200, headers);
  },
};
