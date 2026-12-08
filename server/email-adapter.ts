import type { SanitizedContactSubmission } from "../src/lib/contact-schema";

export interface EmailSendResult {
  delivered: boolean;
  mode: "delivered" | "dry-run";
  messageId: string;
}

export interface EmailTransport {
  send(submission: SanitizedContactSubmission): Promise<EmailSendResult>;
}

export interface ServerContactEnv {
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_TO_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Production transactional email adapter backed by Resend's REST API.
 * Reads credentials strictly from server-side environment variables.
 */
export class ResendEmailTransport implements EmailTransport {
  private readonly apiKey: string;
  private readonly fromEmail: string;
  private readonly toEmail: string;
  private readonly fetchImpl: typeof fetch;

  constructor(
    config: { apiKey: string; fromEmail: string; toEmail: string },
    fetchImpl: typeof fetch = fetch,
  ) {
    this.apiKey = config.apiKey;
    this.fromEmail = config.fromEmail;
    this.toEmail = config.toEmail;
    this.fetchImpl = fetchImpl;
  }

  async send(submission: SanitizedContactSubmission): Promise<EmailSendResult> {
    const safeName = escapeHtml(submission.fullName);
    const safeEmail = escapeHtml(submission.email);
    const safeSubject = escapeHtml(submission.subject);
    const safeMessage = escapeHtml(submission.message).replace(/\n/g, "<br />");

    const response = await this.fetchImpl("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: this.fromEmail,
        to: [this.toEmail],
        reply_to: submission.email,
        subject: `[Portfolio Inquiry] ${submission.subject}`,
        text: [
          `From: ${submission.fullName} <${submission.email}>`,
          `Locale: ${submission.locale.toUpperCase()}`,
          `Subject: ${submission.subject}`,
          "",
          submission.message,
        ].join("\n"),
        html: [
          `<div style="font-family:system-ui,-apple-system,sans-serif;max-width:600px;color:#0f172a;">`,
          `<h2 style="margin:0 0 12px;color:#1d4ed8;">New Portfolio Inquiry</h2>`,
          `<p style="margin:0 0 8px;"><strong>From:</strong> ${safeName} (&lt;${safeEmail}&gt;)</p>`,
          `<p style="margin:0 0 8px;"><strong>Locale:</strong> ${submission.locale.toUpperCase()}</p>`,
          `<p style="margin:0 0 16px;"><strong>Subject:</strong> ${safeSubject}</p>`,
          `<div style="padding:16px;border:1px solid #cbd5e1;border-radius:8px;background:#f8fafc;line-height:1.6;">${safeMessage}</div>`,
          `</div>`,
        ].join(""),
      }),
    });

    if (!response.ok) {
      throw new Error(`Email provider responded with status ${response.status}`);
    }

    const body = (await response.json().catch(() => ({}))) as { id?: string };
    return {
      delivered: true,
      mode: "delivered",
      messageId: body.id ?? `resend-${Date.now()}`,
    };
  }
}

/**
 * Transparent local/staging fallback used when no transactional email provider key
 * is configured on the server. Never claims live delivery occurred.
 */
export class DevDryRunEmailTransport implements EmailTransport {
  async send(_submission: SanitizedContactSubmission): Promise<EmailSendResult> {
    return {
      delivered: false,
      mode: "dry-run",
      messageId: `dry-run-${Date.now()}`,
    };
  }
}

export function createEmailTransport(
  env: ServerContactEnv,
  fetchImpl: typeof fetch = fetch,
): EmailTransport {
  const apiKey = env.RESEND_API_KEY?.trim();
  const fromEmail = env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = env.CONTACT_TO_EMAIL?.trim() || "mahmoudali002@gmail.com";

  if (apiKey && fromEmail) {
    return new ResendEmailTransport({ apiKey, fromEmail, toEmail }, fetchImpl);
  }

  return new DevDryRunEmailTransport();
}
