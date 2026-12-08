import { useState } from "react";
import { Play, Youtube } from "lucide-react";
import { VIDEOS, getYoutubeId } from "@/lib/portfolio-data";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

interface ActiveVideo {
  id: string;
  title: string;
}

export const Videos = () => {
  const [active, setActive] = useState<ActiveVideo | null>(null);

  return (
    <section id="videos" className="container-custom section-padding">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          eyebrow="YouTube"
          title="Featured videos and campaigns."
          description="A selection of promotional videos, shorts, and campaigns from my YouTube channel."
        />
        <a
          href="https://www.youtube.com/@MahmoudAli-002"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
        >
          <Youtube className="h-4 w-4" /> Visit Channel
        </a>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {VIDEOS.map((v, i) => {
          const id = getYoutubeId(v.url);
          const thumb = id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : v.thumb;
          return (
            <Reveal key={v.url} delay={i * 60}>
              <button
                type="button"
                onClick={() => id && setActive({ id, title: v.title })}
                aria-label={`Play video: ${v.title}`}
                className="group relative block w-full overflow-hidden rounded-3xl border border-white/5 bg-surface text-left"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black">
                  <img
                    src={thumb}
                    alt={v.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = v.thumb;
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-md transition-transform group-hover:scale-110">
                      <Play className="ml-1 h-6 w-6 text-foreground" fill="currentColor" />
                    </div>
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-foreground backdrop-blur">
                    {v.type}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-heading text-sm font-semibold text-foreground">{v.title}</h3>
                </div>
              </button>
            </Reveal>
          );
        })}
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-w-5xl overflow-hidden border-white/10 bg-black p-0 sm:rounded-2xl">
          <DialogTitle className="sr-only">
            {active ? active.title : "YouTube video player"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Embedded YouTube video player. Press Escape to close.
          </DialogDescription>
          {active && (
            <div className="aspect-video w-full">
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
};

export default Videos;
