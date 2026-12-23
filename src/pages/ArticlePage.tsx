import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Square } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import SeoHead from "@/components/layout/SeoHead";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";
import { formatLongDate } from "@/lib/format-date";

export function ArticlePage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { locale, t, localizedPath } = useLocale();
  const repo = useContentRepository();

  const article = repo.getArticleBySlug(locale, slug);

  if (!article) {
    return (
      <>
        <SeoHead
          routeKey="notFound"
          titleOverride={`${t.articles.notFoundTitle} — ${repo.getProfile(locale).name}`}
        />
        <section className="container-custom flex min-h-[70vh] flex-col items-center justify-center pt-28 pb-20 text-center">
          <div className="executive-card max-w-lg rounded-3xl p-8 md:p-12">
            <h1 className="font-heading text-3xl font-bold text-foreground">
              {t.articles.notFoundTitle}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              {t.articles.notFoundDescription}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to={localizedPath("/articles")}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                <span>{t.articles.backToArticles}</span>
              </Link>
              <Link
                to={localizedPath("/")}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
              >
                {t.common.backToHome}
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const profile = repo.getProfile(locale);
  const relatedArticles = repo.getRelatedArticles(locale, article.slug);
  const relatedCaseStudy = article.relatedCaseStudySlug
    ? repo.getPublishedCaseStudyBySlug(locale, article.relatedCaseStudySlug)
    : null;

  return (
    <>
      <SeoHead
        routeKey="articleDetail"
        titleOverride={article.seoTitle}
        descriptionOverride={article.description}
        article={article}
      />

      <article className="container-custom pt-28 pb-20 text-start">
        <div className="mb-8">
          <Link
            to={localizedPath("/articles")}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            <span>{t.articles.backToArticles}</span>
          </Link>
        </div>

        <header className="executive-card relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-primary"
            aria-hidden="true"
          />
          <div className="flex flex-wrap items-center gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border bg-surface-elevated px-3 py-1 text-xs font-semibold text-accent"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-5 font-heading text-3xl font-bold leading-tight text-foreground md:text-4xl">
            {article.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {article.excerpt}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-border pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {t.articles.publishedLabel}
              </dt>
              <dd className="mt-1 font-heading text-sm font-semibold text-foreground">
                <time dateTime={article.publishedAt}>
                  {formatLongDate(article.publishedAt, locale)}
                </time>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {t.articles.readingTimeLabel}
              </dt>
              <dd className="mt-1 inline-flex items-center gap-1.5 font-heading text-sm font-semibold text-foreground">
                <Clock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                {article.readingMinutes}
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                {t.articles.audienceLabel}
              </dt>
              <dd className="mt-1 font-heading text-sm font-semibold text-foreground">
                {article.audience}
              </dd>
            </div>
          </dl>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-8">
            {article.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="executive-card scroll-mt-28 rounded-2xl p-6 md:p-8"
              >
                <h2 className="font-heading text-xl font-semibold text-foreground md:text-2xl">
                  {section.heading}
                </h2>

                {(section.paragraphs ?? []).map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base"
                  >
                    {paragraph}
                  </p>
                ))}

                {section.steps && section.steps.length > 0 && (
                  <ol className="mt-5 space-y-3">
                    {section.steps.map((step, index) => (
                      <li
                        key={step.title}
                        className="flex items-start gap-4 rounded-xl border border-border bg-surface-elevated/70 p-4"
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/12 font-heading text-xs font-bold text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <div>
                          <h3 className="font-heading text-sm font-semibold text-foreground">
                            {step.title}
                          </h3>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                            {step.body}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-5 space-y-2.5">
                    {section.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground md:text-base"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.checklist && section.checklist.length > 0 && (
                  <div className="mt-5 rounded-xl border border-border bg-surface-elevated/70 p-4 md:p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-primary">
                      {t.articles.checklistTitle}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {section.checklist.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
                        >
                          <Square className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {section.callout && (
                  <div className="mt-5 rounded-xl border border-primary/25 bg-primary/5 p-4 md:p-5">
                    <p className="font-heading text-sm font-semibold text-foreground">
                      {section.callout.title}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground md:text-base">
                      {section.callout.body}
                    </p>
                  </div>
                )}
              </section>
            ))}

            {article.faq && article.faq.length > 0 && (
              <section className="executive-card rounded-2xl p-6 md:p-8">
                <h2 className="font-heading text-xl font-semibold text-foreground md:text-2xl">
                  {t.articles.faqTitle}
                </h2>
                <dl className="mt-4 space-y-4">
                  {article.faq.map((item) => (
                    <div key={item.question} className="rounded-xl border border-border bg-surface-elevated/70 p-4">
                      <dt className="font-heading text-sm font-semibold text-foreground">
                        {item.question}
                      </dt>
                      <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {article.cta && (
              <section className="executive-card rounded-2xl border-primary/25 p-6 md:p-8">
                <h2 className="font-heading text-xl font-semibold text-foreground md:text-2xl">
                  {article.cta.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {article.cta.body}
                </p>
                <Link
                  to={`${localizedPath("/contact")}?subject=${encodeURIComponent(article.cta.subject)}`}
                  className="mt-5 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
                >
                  <span>{article.cta.label}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </section>
            )}

            {relatedCaseStudy && (
              <section className="executive-card rounded-2xl p-6 md:p-8">
                <p className="text-[11px] font-semibold uppercase tracking-widest text-accent">
                  {t.articles.relatedWork}
                </p>
                <h2 className="mt-2 font-heading text-lg font-semibold text-foreground">
                  <Link
                    to={localizedPath(`/projects/${relatedCaseStudy.slug}`)}
                    className="hover:text-primary"
                  >
                    {relatedCaseStudy.title}
                  </Link>
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {relatedCaseStudy.shortSummary}
                </p>
              </section>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <nav
              className="executive-card rounded-2xl p-6 lg:sticky lg:top-24"
              aria-label={t.articles.tableOfContents}
            >
              <h2 className="font-heading text-base font-semibold text-foreground">
                {t.articles.tableOfContents}
              </h2>
              <ul className="mt-4 space-y-2">
                {article.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="text-sm leading-relaxed text-muted-foreground transition hover:text-primary"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <section className="executive-card rounded-2xl border-primary/25 p-6">
              <h2 className="font-heading text-base font-semibold text-foreground">
                {t.articles.takeawaysTitle}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {article.takeaways.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        {relatedArticles.length > 0 && (
          <section className="mt-16 border-t border-border pt-14">
            <h2 className="font-heading text-2xl font-semibold text-foreground">
              {t.articles.relatedArticles}
            </h2>
            <ul className="mt-8 grid list-none grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map((related) => (
                <li key={related.slug}>
                  <article className="executive-card h-full rounded-2xl p-6">
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      <Link
                        to={localizedPath(`/articles/${related.slug}`)}
                        className="hover:text-primary"
                      >
                        {related.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {related.excerpt}
                    </p>
                  </article>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-12 text-xs text-muted-foreground">
          {profile.name} — {profile.location}
        </p>
      </article>
    </>
  );
}

export default ArticlePage;
