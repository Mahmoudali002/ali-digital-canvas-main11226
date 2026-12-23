/** One submission per minute per browser, so a form can't be used to spam. */
export const CONTACT_RATE_LIMIT_MS = 60_000;
const RATE_LIMIT_KEY = "mahmoud_portfolio_contact_sent_at";

export function contactRateLimitRemainingMs(now = Date.now()): number {
  if (typeof window === "undefined" || !window.localStorage) return 0;
  const last = Number(window.localStorage.getItem(RATE_LIMIT_KEY) ?? 0);
  if (!Number.isFinite(last) || last <= 0) return 0;
  return Math.max(0, CONTACT_RATE_LIMIT_MS - (now - last));
}

export function markContactSent(now = Date.now()): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  window.localStorage.setItem(RATE_LIMIT_KEY, String(now));
}
