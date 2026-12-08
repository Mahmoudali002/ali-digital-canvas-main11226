import { ArrowRight, Download, Sparkles } from "lucide-react";
import Particles from "./Particles";
import AICore from "./AICore";
import Reveal from "./Reveal";
import { PERSONAL, STATS } from "@/lib/portfolio-data";

export const Hero = () => (
  <section id="top" className="relative min-h-screen w-full overflow-hidden pt-28 pb-12">
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="absolute -top-24 -left-24 h-[45vh] w-[45vh] rounded-full bg-primary/15 blur-[130px]" />
      <div className="absolute -bottom-24 -right-24 h-[45vh] w-[45vh] rounded-full bg-accent/15 blur-[130px]" />
    </div>

    <div className="container-custom relative">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <div className="relative flex h-full flex-col justify-center overflow-hidden rounded-[32px] border border-white/5 bg-surface p-8 md:p-12">
            <div className="absolute inset-0 opacity-[0.04] grid-mesh" />
            <div className="absolute inset-0"><Particles /></div>
            <div className="relative z-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                  {PERSONAL.titles.join(" • ")}
                </span>
              </div>

              <h1 className="mb-6 font-heading text-6xl font-bold leading-[0.92] tracking-tighter text-foreground md:text-7xl lg:text-8xl">
                Mahmoud <span className="text-gradient-primary">Ali</span>
              </h1>

              <p className="mb-10 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
                {PERSONAL.tagline}
              </p>

              <div className="flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-xl bg-foreground px-6 py-3.5 font-heading text-sm font-semibold text-background transition-all hover:scale-[1.02] hover:bg-white shadow-[0_0_30px_hsl(0_0%_100%/0.1)]"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href={PERSONAL.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3.5 font-heading text-sm font-semibold text-foreground transition hover:bg-white/[0.08]"
                >
                  <Download className="h-4 w-4" /> Download Resume
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3.5 font-heading text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-90"
                >
                  <Sparkles className="h-4 w-4" /> Hire Me
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-6 lg:col-span-5">
          <Reveal delay={100} className="flex-1">
            <div className="relative flex h-full min-h-[320px] items-center justify-center overflow-hidden rounded-[32px] border border-white/5 bg-surface p-8">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
              <AICore />
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="grid grid-cols-2 gap-4">
              {STATS.slice(0, 2).map((s) => (
                <div
                  key={s.label}
                  className="flex flex-col items-center justify-center rounded-3xl border border-white/5 bg-surface p-6 text-center"
                >
                  <span className="font-heading text-2xl font-bold text-foreground">
                    {s.value}{s.suffix}
                  </span>
                  <span className="mt-1 text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={220} className="lg:col-span-12">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[32px] border border-white/5 bg-surface p-6 md:p-8">
            {STATS.slice(2).map((s, i) => (
              <div key={s.label} className="flex items-center gap-3">
                <div className={`h-8 w-1 rounded-full ${i % 2 === 0 ? "bg-primary" : "bg-accent"}`} />
                <div>
                  <div className="font-heading text-lg font-bold text-foreground">
                    {s.value}{s.suffix} {s.label}
                  </div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground">Portfolio</div>
                </div>
              </div>
            ))}
            <a
              href={PERSONAL.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="group ml-auto inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              Download Resume
              <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Hero;