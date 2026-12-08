import { Palette, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { PROJECTS } from "@/lib/portfolio-data";

export const Behance = () => {
  const creative = PROJECTS.filter((p) => p.category === "Creative AI").slice(0, 6);
  return (
    <section id="creative" className="container-custom section-padding">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          eyebrow="Creative Portfolio"
          title="AI-native branding, campaigns, and visuals."
          description="A visual selection from my Behance — brand systems, ads, and product campaigns."
        />
        <a
          href="https://www.behance.net/mahmoudali002"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm text-foreground hover:bg-white/[0.06]"
        >
          <Palette className="h-4 w-4" /> Visit Behance
        </a>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {creative.map((p, i) => (
          <Reveal key={p.title} delay={i * 60}>
            <a
              href={p.links?.behance ?? "https://www.behance.net/mahmoudali002"}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative block overflow-hidden rounded-3xl border border-white/5 bg-surface"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                <div>
                  <div className="text-[10px] uppercase tracking-widest text-accent">{p.category}</div>
                  <div className="mt-1 font-heading text-lg font-semibold text-foreground">{p.title}</div>
                </div>
                <div className="grid h-9 w-9 place-items-center rounded-full bg-white/10 backdrop-blur transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Behance;