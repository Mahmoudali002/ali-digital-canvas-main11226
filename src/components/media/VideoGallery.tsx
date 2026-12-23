import { useState } from "react";
import { Play, Youtube } from "lucide-react";
import type { VideoRecord } from "@/content/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import Reveal from "@/components/portfolio/Reveal";
import SectionHeader from "@/components/portfolio/SectionHeader";
import { useLocale } from "@/i18n/use-locale";
import { getYoutubeId, isYoutubeShort } from "@/lib/youtube";

interface VideoGalleryProps {
  videos: VideoRecord[];
  eyebrow: string;
  title: string;
  description: string;
  channelUrl?: string;
}

interface ActiveVideo {
  id: string;
  title: string;
  isShort: boolean;
}

export function VideoGallery({
  videos,
  eyebrow,
  title,
  description,
  channelUrl = "https://www.youtube.com/@MahmoudAli-002",
}: VideoGalleryProps) {
  const { t } = useLocale();
  const [active, setActive] = useState<ActiveVideo | null>(null);
  // YouTube only has maxresdefault for some uploads: fall back to hqdefault,
  // then to the gradient card, instead of losing the thumbnail entirely.
  const [thumbStage, setThumbStage] = useState<Record<string, "hq" | "failed">>({});

  if (videos.length === 0) {
    return null;
  }

  return (
    <section id="videos" className="container-custom section-padding">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />
        <a
          href={channelUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start rounded-xl border border-border bg-surface-elevated px-4 py-2.5 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:text-primary md:self-auto"
        >
          <Youtube className="h-4 w-4 text-primary" aria-hidden="true" />
          <span>{t.common.visitChannel}</span>
        </a>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, idx) => {
          const ytId = getYoutubeId(video.url) || video.id;
          const shortFlag = isYoutubeShort(video.url);
          const stage = thumbStage[ytId];
          const thumbUrl = !ytId || stage === "failed"
            ? ""
            : stage === "hq"
              ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`
              : `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`;

          return (
            <Reveal key={video.url} delay={idx * 50}>
              <button
                type="button"
                onClick={() => ytId && setActive({ id: ytId, title: video.title, isShort: shortFlag })}
                aria-label={`${t.common.playVideoPrefix} ${video.title}`}
                className="executive-card group relative block w-full overflow-hidden rounded-2xl text-start transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-surface-elevated">
                  {thumbUrl && (
                    <img
                      src={thumbUrl}
                      alt={video.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      onError={() =>
                        setThumbStage((prev) => ({ ...prev, [ytId]: prev[ytId] ? "failed" : "hq" }))
                      }
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-13 w-13 items-center justify-center rounded-full border border-white/25 bg-slate-950/65 p-3.5 text-white backdrop-blur-md transition-transform group-hover:scale-105 group-hover:bg-primary">
                      <Play className="ms-0.5 h-5 w-5" fill="currentColor" aria-hidden="true" />
                    </div>
                  </div>
                  <span className="absolute start-3.5 top-3.5 rounded-full border border-white/15 bg-slate-950/70 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur">
                    {video.type}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-sm font-semibold text-foreground transition group-hover:text-primary">
                    {video.title}
                  </h3>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent
          className={`${
            active?.isShort ? "max-w-md" : "max-w-5xl"
          } overflow-hidden border-border bg-slate-950 p-0 text-white sm:rounded-2xl`}
        >
          <DialogTitle className="sr-only">
            {active ? active.title : t.common.videoPlayerFallbackTitle}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {t.common.videoDialogDescription}
          </DialogDescription>
          {active && (
            <div className={active.isShort ? "aspect-[9/16] w-full" : "aspect-video w-full"}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${active.id}?autoplay=1`}
                title={active.title}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="h-full w-full"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}

export default VideoGallery;
