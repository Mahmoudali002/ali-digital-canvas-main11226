import { ArrowUpRight, Palette } from "lucide-react";
import SeoHead from "@/components/layout/SeoHead";
import VideoGallery from "@/components/media/VideoGallery";
import SectionHeader from "@/components/portfolio/SectionHeader";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";

export function CreativePage() {
  const { locale, t } = useLocale();
  const repo = useContentRepository();

  const items = repo.getPublishedCreativeItems(locale);
  const videos = repo.getPublishedVideos(locale);
  const behanceProfile = repo.getSocials(locale).find((s) => s.id === "behance");

  return (
    <>
      <SeoHead routeKey="creative" />

      <section className="container-custom pt-32 pb-12 text-start">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            as="h1"
            eyebrow={t.creative.eyebrow}
            title={t.creative.title}
            description={t.creative.description}
          />
          {behanceProfile && (
            <a
              href={behanceProfile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 self-start rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-foreground hover:bg-white/[0.06] md:self-auto"
            >
              <Palette className="h-4 w-4" aria-hidden="true" />
              <span>{t.common.visitBehance}</span>
            </a>
          )}
        </div>

        {items.length > 0 ? (
          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <article
                key={item.slug}
                className="group relative overflow-hidden rounded-3xl border border-white/5 bg-surface"
              >
                {item.coverImage && (
                  <div className="aspect-[4/5] w-full overflow-hidden">
                    <img
                      src={item.coverImage.src}
                      alt={item.coverImage.alt}
                      width={item.coverImage.width}
                      height={item.coverImage.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-6">
                  <div className="text-[11px] uppercase tracking-wider text-accent">
                    {item.category}
                  </div>
                  <h2 className="mt-1 font-heading text-lg font-semibold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">{item.summary}</p>
                  {item.behanceUrl && (
                    <a
                      href={item.behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-primary-glow hover:underline"
                    >
                      <span>{t.projects.behance}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl border border-white/10 bg-surface p-8 md:p-10">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              {t.creative.emptyStateTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {t.creative.emptyStateBody}
            </p>
          </div>
        )}
      </section>

      <VideoGallery
        videos={videos}
        eyebrow={t.creative.videosEyebrow}
        title={t.creative.videosTitle}
        description={t.creative.videosDescription}
      />
    </>
  );
}

export default CreativePage;
