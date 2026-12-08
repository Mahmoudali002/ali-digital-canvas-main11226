import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from "lucide-react";
import { useLocale } from "@/i18n/use-locale";
import {
  CONTACT_LIMITS,
  validateContactInput,
  type ContactField,
  type ContactFieldErrors,
  type ContactSubmissionInput,
} from "@/lib/contact-schema";
import { submitContactForm, type ContactSubmitOutcome } from "@/services/contact-service";

interface ContactFormProps {
  initialSubject?: string;
  submitFn?: (payload: ContactSubmissionInput) => Promise<ContactSubmitOutcome>;
}

type BannerState =
  | { type: "idle" }
  | { type: "delivered" }
  | { type: "dry-run" }
  | { type: "rate-limited" }
  | { type: "error" };

export function ContactForm({
  initialSubject = "",
  submitFn = submitContactForm,
}: ContactFormProps) {
  const { locale, t } = useLocale();
  const copy = t.contact.form;
  const formId = useId();
  const startedAtRef = useRef<number>(Date.now());

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [banner, setBanner] = useState<BannerState>({ type: "idle" });

  useEffect(() => {
    if (initialSubject) {
      setSubject(initialSubject);
    }
  }, [initialSubject]);

  const clearFieldError = (field: ContactField) => {
    if (!fieldErrors[field]) return;
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setBanner({ type: "idle" });

    const payload: ContactSubmissionInput = {
      fullName,
      email,
      subject,
      message,
      locale,
      website,
      startedAt: startedAtRef.current,
    };

    const validation = validateContactInput(payload);
    if (!validation.valid) {
      setFieldErrors(validation.errors);
      return;
    }

    setFieldErrors({});
    setSubmitting(true);

    try {
      const outcome = await submitFn(payload);
      if (outcome.status === "delivered") {
        setBanner({ type: "delivered" });
        setFullName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setWebsite("");
        startedAtRef.current = Date.now();
      } else if (outcome.status === "dry-run") {
        setBanner({ type: "dry-run" });
        setFullName("");
        setEmail("");
        setSubject("");
        setMessage("");
        setWebsite("");
        startedAtRef.current = Date.now();
      } else if (outcome.status === "validation-error") {
        setFieldErrors(outcome.fieldErrors);
      } else if (outcome.status === "rate-limited") {
        setBanner({ type: "rate-limited" });
      } else {
        setBanner({ type: "error" });
      }
    } finally {
      setSubmitting(false);
    }
  };

  const inputBaseClass =
    "mt-1.5 w-full rounded-xl border bg-surface-elevated px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25 disabled:cursor-not-allowed disabled:opacity-60";

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5" aria-busy={submitting}>
      <div>
        <h2 className="font-heading text-xl font-semibold text-foreground">{copy.heading}</h2>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{copy.subheading}</p>
      </div>

      {/* Hidden anti-spam honeypot field — visually off-screen and removed from tab order */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${formId}-website`}>Website</label>
        <input
          id={`${formId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor={`${formId}-fullName`}
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            {copy.fullNameLabel}
          </label>
          <input
            id={`${formId}-fullName`}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            maxLength={CONTACT_LIMITS.fullNameMax}
            value={fullName}
            disabled={submitting}
            onChange={(e) => {
              setFullName(e.target.value);
              clearFieldError("fullName");
            }}
            placeholder={copy.fullNamePlaceholder}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? `${formId}-fullName-error` : undefined}
            className={`${inputBaseClass} ${
              fieldErrors.fullName ? "border-destructive" : "border-border"
            }`}
          />
          {fieldErrors.fullName && (
            <p
              id={`${formId}-fullName-error`}
              role="alert"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {copy.validation[fieldErrors.fullName]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${formId}-email`}
            className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
          >
            {copy.emailLabel}
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            dir="ltr"
            autoComplete="email"
            required
            maxLength={CONTACT_LIMITS.emailMax}
            value={email}
            disabled={submitting}
            onChange={(e) => {
              setEmail(e.target.value);
              clearFieldError("email");
            }}
            placeholder={copy.emailPlaceholder}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? `${formId}-email-error` : undefined}
            className={`${inputBaseClass} ${
              fieldErrors.email ? "border-destructive" : "border-border"
            }`}
          />
          {fieldErrors.email && (
            <p
              id={`${formId}-email-error`}
              role="alert"
              className="mt-1.5 text-xs font-medium text-destructive"
            >
              {copy.validation[fieldErrors.email]}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor={`${formId}-subject`}
          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          {copy.subjectLabel}
        </label>
        <input
          id={`${formId}-subject`}
          name="subject"
          type="text"
          required
          maxLength={CONTACT_LIMITS.subjectMax}
          value={subject}
          disabled={submitting}
          onChange={(e) => {
            setSubject(e.target.value);
            clearFieldError("subject");
          }}
          placeholder={copy.subjectPlaceholder}
          aria-invalid={Boolean(fieldErrors.subject)}
          aria-describedby={fieldErrors.subject ? `${formId}-subject-error` : undefined}
          className={`${inputBaseClass} ${
            fieldErrors.subject ? "border-destructive" : "border-border"
          }`}
        />
        {fieldErrors.subject && (
          <p
            id={`${formId}-subject-error`}
            role="alert"
            className="mt-1.5 text-xs font-medium text-destructive"
          >
            {copy.validation[fieldErrors.subject]}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor={`${formId}-message`}
          className="block text-xs font-semibold uppercase tracking-wider text-muted-foreground"
        >
          {copy.messageLabel}
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={5}
          required
          maxLength={CONTACT_LIMITS.messageMax}
          value={message}
          disabled={submitting}
          onChange={(e) => {
            setMessage(e.target.value);
            clearFieldError("message");
          }}
          placeholder={copy.messagePlaceholder}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? `${formId}-message-error` : undefined}
          className={`${inputBaseClass} resize-y ${
            fieldErrors.message ? "border-destructive" : "border-border"
          }`}
        />
        {fieldErrors.message && (
          <p
            id={`${formId}-message-error`}
            role="alert"
            className="mt-1.5 text-xs font-medium text-destructive"
          >
            {copy.validation[fieldErrors.message]}
          </p>
        )}
      </div>

      {banner.type === "delivered" && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 rounded-xl border border-success/35 bg-success/10 p-4 text-sm text-foreground"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-success" aria-hidden="true" />
          <div>
            <div className="font-semibold">{copy.successDeliveredTitle}</div>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              {copy.successDeliveredBody}
            </p>
          </div>
        </div>
      )}

      {banner.type === "dry-run" && (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 rounded-xl border border-primary/35 bg-primary/10 p-4 text-sm text-foreground"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
          <div>
            <div className="font-semibold">{copy.successDryRunTitle}</div>
            <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
              {copy.successDryRunBody}
            </p>
          </div>
        </div>
      )}

      {(banner.type === "rate-limited" || banner.type === "error") && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-foreground"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" aria-hidden="true" />
          <p className="text-xs leading-relaxed">
            {banner.type === "rate-limited" ? copy.rateLimitError : copy.genericError}
          </p>
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 font-heading text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>{copy.submittingLabel}</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{copy.submitLabel}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}

export default ContactForm;
