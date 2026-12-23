import type { ContactFieldErrors, ContactSubmissionInput } from "@/lib/contact-schema";

export type ContactSubmitOutcome =
  | { status: "delivered"; id: string }
  | { status: "dry-run"; id: string }
  | { status: "validation-error"; fieldErrors: ContactFieldErrors }
  | { status: "rate-limited"; retryAfterSeconds?: number }
  | { status: "error"; message?: string };

interface ApiResponsePayload {
  ok?: boolean;
  success?: boolean | string;
  mode?: "delivered" | "dry-run" | "filtered";
  id?: string;
  code?: string;
  message?: string;
  fieldErrors?: ContactFieldErrors;
  retryAfterSeconds?: number;
}

/**
 * FormSubmit's AJAX endpoint: no account, no server, and the response comes back
 * as JSON so the form can stay on the page and show its own state. The address
 * is the public contact address already printed on the site.
 */
export const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/mahmoudali002@gmail.com";

/** Optional override (e.g. a self-hosted relay) via VITE_CONTACT_ENDPOINT. */
export const CONTACT_ENDPOINT: string =
  (typeof import.meta !== "undefined"
    ? ((import.meta as { env?: Record<string, string | undefined> }).env?.VITE_CONTACT_ENDPOINT ?? "")
    : ""
  ).trim() || FORMSUBMIT_ENDPOINT;

export function isContactEndpointConfigured(): boolean {
  return CONTACT_ENDPOINT.length > 0;
}

export const CONTACT_RATE_LIMIT_MS = 60_000;

/** Never leave a visitor staring at a spinner: give up and offer the fallbacks. */
export const CONTACT_TIMEOUT_MS = 12_000;
const RATE_LIMIT_KEY = "mahmoud_portfolio_contact_sent_at";

export function contactRateLimitRemainingMs(now = Date.now()): number {
  if (typeof window === "undefined" || !window.localStorage) return 0;
  const last = Number(window.localStorage.getItem(RATE_LIMIT_KEY) ?? 0);
  if (!Number.isFinite(last) || last <= 0) return 0;
  return Math.max(0, CONTACT_RATE_LIMIT_MS - (now - last));
}

function markContactSent(now = Date.now()): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  window.localStorage.setItem(RATE_LIMIT_KEY, String(now));
}

export async function submitContactForm(
  payload: ContactSubmissionInput,
  fetchImpl: typeof fetch = fetch,
): Promise<ContactSubmitOutcome> {
  if (!CONTACT_ENDPOINT) {
    return { status: "error", message: "no-endpoint" };
  }

  const remaining = contactRateLimitRemainingMs();
  if (remaining > 0) {
    return { status: "rate-limited", retryAfterSeconds: Math.ceil(remaining / 1000) };
  }

  const subject = payload.subject.trim();
  const body = [
    payload.message.trim(),
    "",
    `— ${payload.fullName}${payload.email ? ` (${payload.email})` : ""}`,
  ].join("\n");

  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller
    ? setTimeout(() => controller.abort(), CONTACT_TIMEOUT_MS)
    : null;

  try {
    const response = await fetchImpl(CONTACT_ENDPOINT, {
      method: "POST",
      ...(controller ? { signal: controller.signal } : {}),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: payload.fullName,
        email: payload.email,
        subject,
        message: body,
        _subject: `رسالة جديدة من موقع محمود علي — ${subject}`,
        _replyto: payload.email,
        _template: "table",
        _captcha: "false",
        _honey: payload.website ?? "",
      }),
    });

    const data = (await response.json().catch(() => ({}))) as ApiResponsePayload;
    const succeeded =
      response.ok && (data.success === true || data.success === "true" || data.ok === true);

    if (succeeded) {
      markContactSent();
      if (data.mode === "dry-run") {
        return { status: "dry-run", id: data.id ?? "" };
      }
      return { status: "delivered", id: data.id ?? "" };
    }

    if (response.status === 429 || data.code === "RATE_LIMITED") {
      const retryHeader = response.headers.get("Retry-After");
      const retryAfterSeconds =
        data.retryAfterSeconds ?? (retryHeader ? Number.parseInt(retryHeader, 10) : undefined);
      return {
        status: "rate-limited",
        retryAfterSeconds: Number.isFinite(retryAfterSeconds) ? retryAfterSeconds : undefined,
      };
    }

    if (response.status === 400 && data.fieldErrors) {
      return { status: "validation-error", fieldErrors: data.fieldErrors };
    }

    return { status: "error", message: data.message };
  } catch {
    return { status: "error", message: "request-failed" };
  } finally {
    if (timer) clearTimeout(timer);
  }
}
