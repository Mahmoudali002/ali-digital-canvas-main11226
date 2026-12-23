import { ArrowRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import SeoHead from "@/components/layout/SeoHead";
import SectionHeader from "@/components/portfolio/SectionHeader";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";
import { formatLongDate } from "@/lib/format-date";

export function ArticlesPage() {
  const { locale, t, localizedPath } = useLocale();
  const repo = useContentRepository();
  const articles = repo.getPublishedArticles(locale);

  return (
    <>
      <SeoHead routeKey="articles" />

      <section className="container-custom pt-28 pb-20 text-start">
        <SectionHeader
          as="h1"
          eyebrow={t.articles.eyebrow}
          title={t.articles.title}
          description={t.articles.description}
        />

        {articles.length > 0 ? (
          <ul className="mt-10 grid list-none grid-cols-1 gap-5 md:grid-cols-2" aria-label={t.articles.listAria}>
            {articles.map((article) => (
              <li key={article.slug}>
                <article className="executive-card flex h-full flex-col rounded-2xl p-6 transition hover:border-primary/40 md:p-8">
                  <div className="flex flex-wrap items-center gap-2">
                    {article.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-surface-elevated px-3 py-1 text-[11px] font-semibold text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="mt-4 font-heading text-xl font-semibold leading-snug text-foreground md:text-2xl">
                    <Link to={localizedPath(`/articles/${article.slug}`)} className="hover:text-primary">
                      {article.title}
                    </Link>
                  </h2>

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-border pt-4 text-xs text-muted-foreground">
                    <time dateTime={article.publishedAt}>{formatLongDate(article.publishedAt, locale)}</time>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      {article.readingMinutes} {t.articles.readingTimeLabel}
                    </span>
                  </div>

                  <Link
                    to={localizedPath(`/articles/${article.slug}`)}
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary/80"
                  >
                    <span>{t.articles.readMore}</span>
                    <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <div className="executive-card mt-10 rounded-2xl p-8 md:p-12">
            <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
              {t.articles.emptyState}
            </p>
          </div>
        )}
      </section>
    </>
  );
}

export default ArticlesPage;
