import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import ContactForm from "@/components/contact/ContactForm";
import { getSocialIcon } from "@/components/layout/icons";
import SeoHead from "@/components/layout/SeoHead";
import SectionHeader from "@/components/portfolio/SectionHeader";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";

/** The contact form needs a server function; keep it off on static hosting. */
const SHOW_CONTACT_FORM = false;

export function ContactPage() {
  const { locale, t } = useLocale();
  const repo = useContentRepository();
  const [searchParams] = useSearchParams();

  const initialSubject = searchParams.get("subject") ?? "";
  const profile = repo.getProfile(locale);
  const socials = repo.getSocials(locale).filter((s) => s.id !== "email");

  const channels = [
    { icon: Mail, label: t.contact.emailLabel, value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "WhatsApp", value: profile.phone, href: `https://wa.me/${profile.phone.replace(/\D/g, "")}` },
    { icon: MapPin, label: t.contact.locationLabel, value: profile.location },
  ];

  return (
    <>
      <SeoHead routeKey="contact" />

      <section className="container-custom pt-28 pb-20 text-start">
        <SectionHeader
          as="h1"
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="executive-card rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3.5 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="text-xs font-medium text-muted-foreground">
                {t.contact.availabilityBadge}
              </span>
            </div>

            {SHOW_CONTACT_FORM ? (
              <ContactForm initialSubject={initialSubject} />
            ) : (
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/${profile.phone.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-3 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{profile.email}</span>
                </a>
              </div>
            )}
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="space-y-3">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {t.contact.directChannelsHeading}
              </h2>
              {channels.map((row) => {
                const Icon = row.icon;
                const content = (
                  <div className="executive-card flex items-center gap-4 rounded-2xl p-4 transition hover:border-primary/40">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                        {row.label}
                      </div>
                      <div
                        className="mt-0.5 truncate font-heading text-sm font-semibold text-foreground"
                        dir="ltr"
                      >
                        {row.value}
                      </div>
                    </div>
                    {row.href && (
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-muted-foreground rtl:-scale-x-100"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                );

                return row.href ? (
                  <a key={row.label} href={row.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={row.label}>{content}</div>
                );
              })}
            </div>

            <div className="executive-card rounded-2xl p-6">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {t.contact.socialHeading}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {socials.map((s) => {
                  const Icon = getSocialIcon(s.icon);
                  return (
                    <a
                      key={s.id}
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{s.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
