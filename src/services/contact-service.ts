import type { ContactFieldErrors, ContactSubmissionInput } from "@/lib/contact-schema";

export type ContactSubmitOutcome =
  | { status: "delivered"; id: string }
  | { status: "dry-run"; id: string }
  | { status: "validation-error"; fieldErrors: ContactFieldErrors }
  | { status: "rate-limited"; retryAfterSeconds?: number }
  | { status: "error"; message?: string };

interface ApiResponsePayload {
  ok?: boolean;
  mode?: "delivered" | "dry-run" | "filtered";
  id?: string;
  code?: string;
  message?: string;
  fieldErrors?: ContactFieldErrors;
  retryAfterSeconds?: number;
}

export async function submitContactForm(
  payload: ContactSubmissionInput,
  fetchImpl: typeof fetch = fetch,
): Promise<ContactSubmitOutcome> {
  try {
    const response = await fetchImpl("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = (await response.json().catch(() => ({}))) as ApiResponsePayload;

    if (response.ok && data.ok) {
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
    return { status: "error" };
  }
}
