import { type FormEvent, useEffect, useId, useMemo, useRef, useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { useLocale } from "@/i18n/use-locale";
import { validateContactInput, type ContactFieldErrors } from "@/lib/contact-schema";
import { contactRateLimitRemainingMs, markContactSent } from "@/lib/contact-rate-limit";
/**
 * FormSubmit's plain endpoint. The form posts natively into a hidden iframe, so
 * no JavaScript fetch, CORS or preflight is involved: this is the path that works
 * for ordinary visitors, and the page stays where it is.
 */
const FORM_ENDPOINT = "https://formsubmit.co/mahmoudali002@gmail.com";
const FORM_TARGET = "contact-form-target";
const FORM_TIMEOUT_MS = 20_000;

interface ContactFormProps {
  initialSubject?: string;
  emailAddress: string;
  whatsappNumber: string;
}

type SubmitStatus = "idle" | "sending" | "delivered" | "failed" | "rate-limited";

export function ContactForm({ initialSubject = "", emailAddress, whatsappNumber }: ContactFormProps) {
  const { t } = useLocale();
  const copy = t.contact.form;
  const formId = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [startedAt] = useState(() => Date.now());

  // A hung submission must not leave the visitor on a spinner forever.
  useEffect(() => {
    if (status !== "sending") return;
    const timer = setTimeout(() => setStatus("failed"), FORM_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const waNumber = whatsappNumber.replace(/\D/g, "");

  const bodyText = useMemo(
    () => `${message}\n\n— ${fullName}${email ? ` (${email})` : ""}`,
    [message, fullName, email],
  );

  const validate = () => {
    const result = validateContactInput({
      fullName,
      email,
      subject,
      message,
      website,
      startedAt,
    });
    const nextErrors: ContactFieldErrors = result.valid ? {} : result.errors;
    setErrors(nextErrors);
    return result.valid;
  };

  const openMailApp = () => {
    const href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = href;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (status === "sending" || status === "delivered") return;
    if (!validate()) return;

    const remaining = contactRateLimitRemainingMs();
    if (remaining > 0) {
      setStatus("rate-limited");
      return;
    }

    setStatus("sending");
    // Native POST into the hidden iframe: no CORS, no fetch, works everywhere.
    formRef.current?.submit();
  };

  const handleFrameLoad = () => {
    if (status !== "sending") return;
    markContactSent();
    setStatus("delivered");
    setFullName("");
    setEmail("");
    setSubject(initialSubject);
    setMessage("");
    setWebsite("");
  };

  const whatsappHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    `${subject}\n\n${bodyText}`,
  )}`;

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-border bg-surface-elevated px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary/50 focus:outline-none";

  return (
    <div className="mt-6">
      <h2 className="font-heading text-xl font-semibold text-foreground">{copy.heading}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy.subheading}</p>

      <form
        ref={formRef}
        className="mt-6 space-y-4"
        action={FORM_ENDPOINT}
        method="POST"
        target={FORM_TARGET}
        onSubmit={handleSubmit}
        noValidate
      >
        <input type="hidden" name="_subject" value={`رسالة جديدة من موقع محمود علي — ${subject || "استفسار"}`} />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_replyto" value={email} />
        <input type="hidden" name="_honey" value={website} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-name`} className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {copy.fullNameLabel}
            </label>
            <input
              id={`${formId}-name`}
              name="name"
              className={inputClass}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={copy.fullNamePlaceholder}
              autoComplete="name"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-destructive">{copy.validation[errors.fullName]}</p>
            )}
          </div>
          <div>
            <label htmlFor={`${formId}-email`} className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {copy.emailLabel}
            </label>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={copy.emailPlaceholder}
              autoComplete="email"
              dir="ltr"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-destructive">{copy.validation[errors.email]}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor={`${formId}-subject`} className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            {copy.subjectLabel}
          </label>
          <input
            id={`${formId}-subject`}
            name="subject"
            className={inputClass}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={copy.subjectPlaceholder}
          />
          {errors.subject && (
              <p className="mt-1 text-xs text-destructive">{copy.validation[errors.subject]}</p>
            )}
        </div>

        <div>
          <label htmlFor={`${formId}-message`} className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            {copy.messageLabel}
          </label>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={5}
            className={inputClass}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={copy.messagePlaceholder}
          />
          {errors.message && (
              <p className="mt-1 text-xs text-destructive">{copy.validation[errors.message]}</p>
            )}
        </div>

        {/* Anti-spam honeypot: hidden from people, tempting to bots. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${formId}-website`}>Website</label>
          <input
            id={`${formId}-website`}
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            disabled={status === "sending" || status === "delivered"}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{status === "sending" ? copy.sendingLabel : copy.submitLabel}</span>
          </button>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{copy.whatsappAction}</span>
          </a>
        </div>

        <p className="text-xs text-muted-foreground">
          {copy.whatsappHint}{" "}
          <button
            type="button"
            onClick={() => {
              if (validate()) openMailApp();
            }}
            className="font-medium text-primary hover:underline"
          >
            {copy.emailFallbackLabel}
          </button>
        </p>

        {status === "delivered" && (
          <div className="rounded-xl border border-border bg-surface-elevated p-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold text-foreground">
                {copy.deliveredTitle}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {copy.deliveredBody}
            </p>
          </div>
        )}

        {status === "rate-limited" && (
          <div className="rounded-xl border border-border bg-surface-elevated p-4">
            <span className="text-sm font-semibold text-foreground">{copy.rateLimitedTitle}</span>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {copy.rateLimitedBody}
            </p>
          </div>
        )}

        {status === "failed" && (
          <div className="rounded-xl border border-destructive/40 bg-surface-elevated p-4">
            <span className="text-sm font-semibold text-foreground">{copy.failedTitle}</span>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
              {copy.failedBody}{" "}
              <a href={`mailto:${emailAddress}`} className="font-medium text-primary hover:underline" dir="ltr">
                {emailAddress}
              </a>
            </p>
          </div>
        )}
        <iframe
          name={FORM_TARGET}
          title={copy.deliveredTitle}
          className="hidden"
          onLoad={handleFrameLoad}
        />
      </form>
    </div>
  );
}

export default ContactForm;
