export type ContactField = "fullName" | "email" | "subject" | "message";

export type ContactValidationCode =
  | "fullNameRequired"
  | "fullNameLength"
  | "emailRequired"
  | "emailInvalid"
  | "subjectRequired"
  | "subjectLength"
  | "messageRequired"
  | "messageLength";

export type ContactFieldErrors = Partial<Record<ContactField, ContactValidationCode>>;

export interface ContactSubmissionInput {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  locale?: "en" | "ar";
  /** Hidden anti-spam honeypot field — must remain empty for genuine submissions. */
  website?: string;
  /** Client epoch timestamp (ms) when the form rendered, used for bot-speed filtering. */
  startedAt?: number;
  /** Optional Cloudflare Turnstile response token when configured on the server. */
  turnstileToken?: string;
}

export interface SanitizedContactSubmission {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  locale: "en" | "ar";
}

export type ContactValidationResult =
  | { valid: true; data: SanitizedContactSubmission; errors: ContactFieldErrors }
  | { valid: false; errors: ContactFieldErrors };

export const CONTACT_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 100,
  emailMax: 254,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 15,
  messageMax: 3000,
  maxPayloadBytes: 16 * 1024,
  minDwellMs: 1200,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function sanitizeSingleLine(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\0/g, "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

export function sanitizeMultiLine(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/\0/g, "")
    .replace(/\r\n?/g, "\n")
    .trim();
}

export function validateContactInput(raw: Partial<ContactSubmissionInput>): ContactValidationResult {
  const fullName = sanitizeSingleLine(raw.fullName);
  const email = sanitizeSingleLine(raw.email).toLowerCase();
  const subject = sanitizeSingleLine(raw.subject);
  const message = sanitizeMultiLine(raw.message);
  const locale: "en" | "ar" = raw.locale === "ar" ? "ar" : "en";

  const errors: ContactFieldErrors = {};

  if (!fullName) {
    errors.fullName = "fullNameRequired";
  } else if (
    fullName.length < CONTACT_LIMITS.fullNameMin ||
    fullName.length > CONTACT_LIMITS.fullNameMax
  ) {
    errors.fullName = "fullNameLength";
  }

  if (!email) {
    errors.email = "emailRequired";
  } else if (email.length > CONTACT_LIMITS.emailMax || !EMAIL_PATTERN.test(email)) {
    errors.email = "emailInvalid";
  }

  if (!subject) {
    errors.subject = "subjectRequired";
  } else if (
    subject.length < CONTACT_LIMITS.subjectMin ||
    subject.length > CONTACT_LIMITS.subjectMax
  ) {
    errors.subject = "subjectLength";
  }

  if (!message) {
    errors.message = "messageRequired";
  } else if (
    message.length < CONTACT_LIMITS.messageMin ||
    message.length > CONTACT_LIMITS.messageMax
  ) {
    errors.message = "messageLength";
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    data: { fullName, email, subject, message, locale },
    errors: {},
  };
}
