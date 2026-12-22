import { useState } from "react";
import { ArrowUpRight, Palette } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import SeoHead from "@/components/layout/SeoHead";
import VideoGallery from "@/components/media/VideoGallery";
import SectionHeader from "@/components/portfolio/SectionHeader";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CREATIVE_CATEGORIES,
  type CreativeCategoryId,
  type CreativeGalleryItem,
} from "@/content/types";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";
import { assetUrl } from "@/lib/asset-url";

type CreativeFilter = "all" | CreativeCategoryId;

const FILTER_OPTIONS: CreativeFilter[] = ["all", ...CREATIVE_CATEGORIES];

function parseCreativeCategory(raw: string | null): CreativeFilter {
  if (raw && (CREATIVE_CATEGORIES as readonly string[]).includes(raw)) {
    return raw as CreativeCategoryId;
  }
  return "all";
}

export function CreativePage() {
  const { locale, t } = useLocale();
  const repo = useContentRepository();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedItem, setSelectedItem] = useState<CreativeGalleryItem | null>(null);

  const activeCategory = parseCreativeCategory(searchParams.get("category"));
  const allPublished = repo.getPublishedCreativeItems(locale, "all");
  const filtered = repo.getPublishedCreativeItems(locale, activeCategory);
  const videos = repo.getPublishedVideos(locale);
  const behanceProfile = repo.getSocials(locale).find((s) => s.id === "behance");

  const handleSelectCategory = (category: CreativeFilter) => {
    if (category === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  return (
    <>
      <SeoHead routeKey="creative" />

      <section className="container-custom pt-28 pb-12 text-start">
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
              className="inline-flex items-center gap-2 self-start rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary md:self-auto"
            >
              <Palette className="h-4 w-4 text-accent" aria-hidden="true" />
              <span>{t.common.visitBehance}</span>
            </a>
          )}
        </div>

        <div
          className="mt-10 flex flex-wrap gap-2"
          role="group"
          aria-label={t.creative.filterAria}
        >
          {FILTER_OPTIONS.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => handleSelectCategory(category)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                activeCategory === category
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {t.creative.categories[category]}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <article
                key={item.slug}
                className="executive-card group relative flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
              >
                {item.coverImage && (
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="aspect-[4/3] w-full overflow-hidden bg-surface-elevated text-start"
                    aria-label={`${t.common.viewDetails}: ${item.title}`}
                  >
                    <img
                      src={assetUrl(item.coverImage.src)}
                      alt={item.coverImage.alt}
                      width={item.coverImage.width}
                      height={item.coverImage.height}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-accent">
                    {t.creative.categories[item.category]}
                  </div>
                  <h2 className="mt-1 font-heading text-lg font-semibold text-foreground">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.summary}
                  </p>
                  {item.tools.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-border bg-surface-elevated px-2 py-0.5 text-[11px] text-muted-foreground"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedItem(item)}
                      className="text-xs font-semibold text-primary hover:underline"
                    >
                      {t.common.viewDetails}
                    </button>
                    {item.behanceUrl && (
                      <a
                        href={item.behanceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
                      >
                        <span>{t.projects.behance}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="executive-card mt-10 rounded-2xl p-8 md:p-10">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              {t.creative.emptyStateTitle}
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              {allPublished.length === 0 ? t.creative.emptyStateBody : t.creative.emptyCategoryBody}
            </p>
          </div>
        )}
      </section>

      <Dialog open={Boolean(selectedItem)} onOpenChange={(open) => !open && setSelectedItem(null)}>
        <DialogContent className="max-w-3xl overflow-hidden border-border bg-surface p-0 text-start sm:rounded-2xl">
          {selectedItem && (
            <>
              {selectedItem.coverImage && (
                <div className="max-h-[60vh] overflow-hidden bg-surface-elevated">
                  <img
                    src={assetUrl(selectedItem.coverImage.src)}
                    alt={selectedItem.coverImage.alt}
                    width={selectedItem.coverImage.width}
                    height={selectedItem.coverImage.height}
                    className="h-full w-full object-contain"
                  />
                </div>
              )}
              <div className="p-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-accent">
                  {t.creative.categories[selectedItem.category]}
                </div>
                <DialogTitle className="mt-1 font-heading text-2xl font-bold text-foreground">
                  {selectedItem.title}
                </DialogTitle>
                <DialogDescription className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {selectedItem.details ?? selectedItem.summary}
                </DialogDescription>
                {selectedItem.tools.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {selectedItem.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-border bg-surface-elevated px-2.5 py-1 text-xs font-medium text-foreground"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
                {selectedItem.behanceUrl && (
                  <div className="mt-6">
                    <a
                      href={selectedItem.behanceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground"
                    >
                      <span>{t.projects.behance}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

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
