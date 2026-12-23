import { ArrowRight, Check, Clock, Compass, Workflow, Bot, Sparkles, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import SeoHead from "@/components/layout/SeoHead";
import Reveal from "@/components/portfolio/Reveal";
import SectionHeader from "@/components/portfolio/SectionHeader";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";

const OFFER_ICONS = {
  compass: Compass,
  workflow: Workflow,
  bot: Bot,
} as const;

export function ServicesPage() {
  const { locale, t, localizedPath } = useLocale();
  const repo = useContentRepository();
  const offers = repo.getPublishedServiceOffers(locale);
  const faqItems = repo.getPublishedFaqItems(locale);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <SeoHead routeKey="services" />

      <section className="container-custom pt-28 pb-12 text-start">
        <SectionHeader
          as="h1"
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          description={t.services.description}
        />
      </section>

      <section className="container-custom pb-16">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {offers.map((offer, index) => {
            const Icon = OFFER_ICONS[offer.icon as keyof typeof OFFER_ICONS] ?? Compass;
            return (
              <Reveal key={offer.id} delay={index * 60}>
                <article className="executive-card flex h-full flex-col rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h2 className="font-heading text-lg font-semibold leading-snug text-foreground">
                      {offer.title}
                    </h2>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {offer.summary}
                  </p>

                  <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                    <span className="font-semibold text-foreground">
                      {t.services.audienceLabel}:
                    </span>{" "}
                    {offer.audience}
                  </p>

                  <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-t border-border pt-4">
                    <div>
                      <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                        {t.services.priceLabel}
                      </div>
                      <div className="font-heading text-lg font-semibold text-primary">
                        {offer.priceFrom}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                        {t.services.durationLabel}
                      </div>
                      <div className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground">
                        <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        {offer.duration}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      {t.services.stepsLabel}
                    </div>
                    <ol className="mt-3 space-y-2.5">
                      {offer.steps.map((step, stepIndex) => (
                        <li key={step} className="flex gap-2.5 text-sm leading-relaxed">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-border bg-surface-elevated text-[11px] font-semibold text-primary">
                            {stepIndex + 1}
                          </span>
                          <span className="text-muted-foreground">{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  {offer.note && (
                    <p className="mt-4 text-[11px] leading-relaxed text-muted-foreground">
                      {offer.note}
                    </p>
                  )}

                  <div className="mt-auto pt-5">
                    <Link
                      to={`${localizedPath("/contact")}?subject=${encodeURIComponent(offer.title)}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 font-heading text-sm font-semibold text-primary-foreground transition hover:bg-primary/90"
                    >
                      <span>{t.services.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
          <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          {t.services.termsNote}
        </p>
      </section>


      {faqItems.length > 0 && (
        <section id="faq" className="container-custom pb-20">
          <SectionHeader
            eyebrow={t.services.faqEyebrow}
            title={t.services.faqTitle}
            description={t.services.faqDescription}
          />
          <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-2">
            {faqItems.map((item) => (
              <details
                key={item.id}
                className="executive-card group rounded-2xl p-5 text-start [&_summary::-webkit-details-marker]:hidden"
              >
                <summary className="flex cursor-pointer items-start justify-between gap-3 font-heading text-sm font-semibold text-foreground">
                  <span>{item.question}</span>
                  <ChevronDown
                    className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
              </details>
            ))}
          </div>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        </section>
      )}

      <section className="container-custom pb-20">
        <div className="executive-card rounded-2xl p-8 md:p-10">
          <div className="flex items-start gap-4">
            <div className="hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground sm:flex">
              <Sparkles className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="text-start">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                {t.services.closingTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                {t.services.closingBody}
              </p>
              <Link
                to={localizedPath("/contact")}
                className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-2.5 font-heading text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary"
              >
                <span>{t.common.contactMe}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ServicesPage;
