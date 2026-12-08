# Interactive Server-Backed Contact Form Implementation

**Document Version:** 1.0  
**Date:** 2026-12-08  
**Branch:** `feat/phase3-visual-experience`

---

## 1. Architecture Overview (Zero Host Lock-In, Zero New Runtime Dependencies)

The contact system was engineered using Web Standards (`Request` / `Response` / `fetch`) and strict TypeScript so the exact same validation, anti-spam, rate-limiting, and email transport logic runs locally in Vite dev mode and deploys cleanly to any future hosting provider (Cloudflare Pages Functions, Vercel, Netlify Functions, AWS Lambda, or Node/Docker) without rewriting application code.

| File | Responsibility |
| :--- | :--- |
| `src/lib/contact-schema.ts` | Shared client + server validation, length limits (`fullName` 2–100, `email` ≤254, `subject` 3–150, `message` 15–3,000), control-character sanitization |
| `server/rate-limiter.ts` | Sliding-window IP rate limiter (`SlidingWindowRateLimiter`, default 5 requests / 15 min per IP, bounded memory pruning) returning `retryAfterSeconds` |
| `server/email-adapter.ts` | Pluggable `EmailTransport` interface, `ResendEmailTransport` (reads server-only env vars, HTML-escapes body, sets `reply_to`), and honest `DevDryRunEmailTransport` |
| `server/contact-handler.ts` | Portable Fetch-API `handleContactRequest(request, options)` enforcing HTTP method, content-type, payload cap (`16 KB`), rate limit, honeypot, dwell check, schema validation, optional Turnstile verification, and email dispatch |
| `server/vite-contact-middleware.ts` | Vite dev-server middleware plugin mounting `POST /api/contact` locally during `npm run dev` |
| `src/services/contact-service.ts` | Typed frontend API client (`submitContactForm`) mapping HTTP responses (`200`, `400`, `429`, `5xx`, network error) to discriminated outcomes |
| `src/components/contact/ContactForm.tsx` | Accessible EN/AR form with `?subject=` pre-fill, field-level `aria-invalid` / `aria-describedby` errors, loading spinner, hidden honeypot, and distinct delivery vs dry-run banners |
| `.env.example` | Server-only environment variable template (never prefixed with `VITE_`) |

---

## 2. Security & Spam Protection Controls

1. **Zero Client-Side Secret Exposure:** API keys (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`) are strictly server-only environment variables. None are ever prefixed with `VITE_` or embedded in browser bundles.
2. **HTTP & Payload Hardening:**
   - Rejects non-`POST` requests (`405 Method Not Allowed` with `Allow: POST`).
   - Enforces `application/json` (`415 Unsupported Media Type`).
   - Enforces `16 KB` payload ceiling (`413 Payload Too Large`) and rejects malformed/non-object JSON (`400 Bad Request`).
   - Sets `Cache-Control: no-store` on all API responses.
3. **Dual Anti-Spam Layers:**
   - **Hidden Honeypot (`website`):** Off-screen `sr-only`, `aria-hidden="true"`, `tabIndex={-1}`, `autoComplete="off"`. Non-empty submissions return `202` (`mode: "filtered"`) silently without invoking the email provider.
   - **Minimum Dwell Check (`startedAt`):** Submissions completed faster than `1,200 ms` after form render are filtered (`202`) without consuming email quota.
   - **Optional Cloudflare Turnstile:** Automatically enforced server-side against `https://challenges.cloudflare.com/turnstile/v0/siteverify` whenever `TURNSTILE_SECRET_KEY` is configured.
4. **IP Sliding-Window Rate Limiting:** Exceeding 5 submissions in 15 minutes returns `429 Too Many Requests` with an RFC-compliant `Retry-After` header.
5. **XSS-Safe HTML Email Construction:** All user-supplied fields are HTML-entity escaped before assembling HTML email bodies in `ResendEmailTransport`.

---

## 3. Honest Delivery Status (Dry-Run vs Live Delivery)

- **When `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` are NOT set (local/unconfigured server):**
  - `POST /api/contact` executes full validation, spam filtering, and rate limiting, then responds `HTTP 200` with `{ "ok": true, "mode": "dry-run", "id": "dry-run-..." }`.
  - The UI displays an informational banner explicitly stating: *"Inquiry validated (Local development mode) — Live email delivery is inactive until a transactional provider key (e.g., Resend) is configured on the server."*
- **When `RESEND_API_KEY` + `CONTACT_FROM_EMAIL` ARE configured on the production server:**
  - `ResendEmailTransport` dispatches the email via Resend's REST API and returns `{ "ok": true, "mode": "delivered", "id": "<resend-id>" }`.
  - The UI displays the green delivered confirmation banner.
- **Note:** Live outbound email delivery has NOT been claimed as active locally because no production provider API key is stored in this repository.

---

## 4. Verification Summary

- **Automated Unit & UI Tests (`src/test/contact.test.tsx`):** Verified EN & AR client validation, `?subject=` query pre-fill, honest dry-run banner, rate-limit banner, HTTP `405`/`415`/`400`/`202`/`429`/`200` server paths, honeypot & dwell filtering, and mock `EmailTransport` invocation.
- **Live Vite Middleware Smoke Probe:** Confirmed live HTTP `405` on `GET /api/contact`, HTTP `400` with structured `fieldErrors` on invalid `POST`, and HTTP `200` `{"ok":true,"mode":"dry-run"}` on valid `POST`.
