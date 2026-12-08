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
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});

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
          className="inline-flex items-center gap-2 self-start rounded-xl bg-gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow md:self-auto"
        >
          <Youtube className="h-4 w-4" aria-hidden="true" />
          <span>{t.common.visitChannel}</span>
        </a>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {videos.map((video, idx) => {
          const ytId = getYoutubeId(video.url) || video.id;
          const shortFlag = isYoutubeShort(video.url);
          const thumbFailed = Boolean(failedThumbIds[ytId]);
          const thumbUrl = ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : "";

          return (
            <Reveal key={video.url} delay={idx * 60}>
              <button
                type="button"
                onClick={() => ytId && setActive({ id: ytId, title: video.title, isShort: shortFlag })}
                aria-label={`${t.common.playVideoPrefix} ${video.title}`}
                className="group relative block w-full overflow-hidden rounded-3xl border border-white/5 bg-surface text-start"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-gradient-to-br from-primary/20 via-surface to-accent/10">
                  {thumbUrl && !thumbFailed && (
                    <img
                      src={thumbUrl}
                      alt={video.title}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      onError={() =>
                        setFailedThumbIds((prev) => ({ ...prev, [ytId]: true }))
                      }
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-transform group-hover:scale-110">
                      <Play className="ms-1 h-6 w-6 text-foreground" fill="currentColor" aria-hidden="true" />
                    </div>
                  </div>
                  <span className="absolute start-4 top-4 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-foreground backdrop-blur">
                    {video.type}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-sm font-semibold text-foreground">{video.title}</h3>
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
          } overflow-hidden border-white/10 bg-black p-0 sm:rounded-2xl`}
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
