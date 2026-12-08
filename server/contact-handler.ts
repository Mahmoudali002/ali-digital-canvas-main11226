import {
  CONTACT_LIMITS,
  validateContactInput,
  type ContactFieldErrors,
  type ContactSubmissionInput,
} from "../src/lib/contact-schema";
import {
  createEmailTransport,
  type EmailTransport,
  type ServerContactEnv,
} from "./email-adapter";
import { SlidingWindowRateLimiter } from "./rate-limiter";

export interface ContactHandlerOptions {
  env?: ServerContactEnv;
  clientIp?: string;
  rateLimiter?: SlidingWindowRateLimiter;
  transport?: EmailTransport;
  fetchImpl?: typeof fetch;
  now?: () => number;
}

export interface ContactApiResponseBody {
  ok: boolean;
  mode?: "delivered" | "dry-run" | "filtered";
  id?: string;
  code?:
    | "METHOD_NOT_ALLOWED"
    | "UNSUPPORTED_MEDIA_TYPE"
    | "PAYLOAD_TOO_LARGE"
    | "INVALID_JSON"
    | "RATE_LIMITED"
    | "VALIDATION_ERROR"
    | "CAPTCHA_FAILED"
    | "EMAIL_PROVIDER_ERROR";
  message?: string;
  fieldErrors?: ContactFieldErrors;
  retryAfterSeconds?: number;
}

const defaultRateLimiter = new SlidingWindowRateLimiter({
  maxRequests: 5,
  windowMs: 15 * 60 * 1000,
});

function jsonResponse(
  body: ContactApiResponseBody,
  status: number,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function resolveClientIp(request: Request, explicitIp?: string): string {
  if (explicitIp && explicitIp.trim()) return explicitIp.trim();
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const first = forwardedFor.split(",")[0]?.trim();
    if (first) return first;
  }
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "127.0.0.1";
}

async function verifyTurnstileToken(
  token: string,
  secretKey: string,
  clientIp: string,
  fetchImpl: typeof fetch,
): Promise<boolean> {
  if (!token.trim()) return false;
  const body = new URLSearchParams({
    secret: secretKey,
    response: token.trim(),
    remoteip: clientIp,
  });

  const res = await fetchImpl("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!res.ok) return false;

  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  return data.success === true;
}

/**
 * Host-agnostic Web Standards Request/Response handler for POST /api/contact.
 * Can be mounted on Vite dev middleware, Cloudflare Pages Functions, Vercel,
 * Netlify Functions, Express/Fastify, or Node HTTP servers without rewriting logic.
 */
export async function handleContactRequest(
  request: Request,
  options: ContactHandlerOptions = {},
): Promise<Response> {
  if (request.method.toUpperCase() !== "POST") {
    return jsonResponse(
      { ok: false, code: "METHOD_NOT_ALLOWED", message: "Only POST requests are supported." },
      405,
      { Allow: "POST" },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse(
      {
        ok: false,
        code: "UNSUPPORTED_MEDIA_TYPE",
        message: "Content-Type must be application/json.",
      },
      415,
    );
  }

  const nowFn = options.now ?? (() => Date.now());
  const nowMs = nowFn();
  const clientIp = resolveClientIp(request, options.clientIp);
  const limiter = options.rateLimiter ?? defaultRateLimiter;
  const rateCheck = limiter.check(clientIp, nowMs);

  if (!rateCheck.allowed) {
    return jsonResponse(
      {
        ok: false,
        code: "RATE_LIMITED",
        message: "Too many contact requests. Please wait before trying again.",
        retryAfterSeconds: rateCheck.retryAfterSeconds,
      },
      429,
      { "Retry-After": String(rateCheck.retryAfterSeconds) },
    );
  }

  const rawBody = await request.text();
  if (new TextEncoder().encode(rawBody).byteLength > CONTACT_LIMITS.maxPayloadBytes) {
    return jsonResponse(
      {
        ok: false,
        code: "PAYLOAD_TOO_LARGE",
        message: "Request body exceeds the maximum allowed payload size.",
      },
      413,
    );
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawBody);
  } catch {
    return jsonResponse(
      { ok: false, code: "INVALID_JSON", message: "Request body must be valid JSON." },
      400,
    );
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return jsonResponse(
      { ok: false, code: "INVALID_JSON", message: "Request body must be a JSON object." },
      400,
    );
  }

  const payload = parsed as Partial<ContactSubmissionInput>;

  // Anti-spam 1: Hidden honeypot trap (drop silently without invoking transactional email quota)
  if (typeof payload.website === "string" && payload.website.trim().length > 0) {
    return jsonResponse({ ok: true, mode: "filtered", id: `filtered-${nowMs}` }, 202);
  }

  // Anti-spam 2: Reject sub-human automated submissions when startedAt timestamp is supplied
  if (
    typeof payload.startedAt === "number" &&
    Number.isFinite(payload.startedAt) &&
    nowMs - payload.startedAt >= 0 &&
    nowMs - payload.startedAt < CONTACT_LIMITS.minDwellMs
  ) {
    return jsonResponse({ ok: true, mode: "filtered", id: `filtered-${nowMs}` }, 202);
  }

  // Server-side validation & sanitization
  const validation = validateContactInput(payload);
  if (!validation.valid) {
    return jsonResponse(
      {
        ok: false,
        code: "VALIDATION_ERROR",
        message: "Please correct the highlighted fields and try again.",
        fieldErrors: validation.errors,
      },
      400,
    );
  }

  const env = options.env ?? {};
  const fetchImpl = options.fetchImpl ?? fetch;

  // Optional Turnstile verification when server secret is configured
  const turnstileSecret = env.TURNSTILE_SECRET_KEY?.trim();
  if (turnstileSecret) {
    const token = typeof payload.turnstileToken === "string" ? payload.turnstileToken : "";
    const passed = await verifyTurnstileToken(token, turnstileSecret, clientIp, fetchImpl);
    if (!passed) {
      return jsonResponse(
        {
          ok: false,
          code: "CAPTCHA_FAILED",
          message: "Verification check failed. Please retry.",
        },
        403,
      );
    }
  }

  const transport = options.transport ?? createEmailTransport(env, fetchImpl);

  try {
    const result = await transport.send(validation.data);
    return jsonResponse(
      {
        ok: true,
        mode: result.mode,
        id: result.messageId,
      },
      200,
    );
  } catch {
    return jsonResponse(
      {
        ok: false,
        code: "EMAIL_PROVIDER_ERROR",
        message: "Unable to dispatch your inquiry right now. Please try direct email.",
      },
      502,
    );
  }
}
