import { type FormEvent, useId, useMemo, useState } from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { useLocale } from "@/i18n/use-locale";
import { validateContactInput, type ContactFieldErrors } from "@/lib/contact-schema";

interface ContactFormProps {
  initialSubject?: string;
  emailAddress: string;
  whatsappNumber: string;
}

export function ContactForm({ initialSubject = "", emailAddress, whatsappNumber }: ContactFormProps) {
  const { t } = useLocale();
  const copy = t.contact.form;
  const formId = useId();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [handedOff, setHandedOff] = useState(false);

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
      website: "",
      startedAt: Date.now() - 4000,
    });
    const nextErrors: ContactFieldErrors = result.valid ? {} : result.errors;
    setErrors(nextErrors);
    return result.valid;
  };

  const handleMailto = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;
    const href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    window.location.href = href;
    setHandedOff(true);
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

      <form className="mt-6 space-y-4" onSubmit={handleMailto} noValidate>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-name`} className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {copy.fullNameLabel}
            </label>
            <input
              id={`${formId}-name`}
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

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{copy.submitLabel}</span>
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

        <p className="text-xs text-muted-foreground">{copy.whatsappHint}</p>

        {handedOff && (
          <div className="rounded-xl border border-border bg-surface-elevated p-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="text-sm font-semibold text-foreground">{copy.handoffTitle}</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{copy.handoffBody}</p>
          </div>
        )}
      </form>
    </div>
  );
}

export default ContactForm;
