import { Github, GitFork, Star, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const repos = [
  { name: "prompt-pack", desc: "A curated prompt library with categories, tagging, and one-click LLM deploy.", stars: 128, forks: 22 },
  { name: "content-strategist-agent", desc: "Autonomous agent for AI-powered content research, planning, and drafting.", stars: 96, forks: 14 },
  { name: "captioncraft-ai", desc: "Multi-platform caption generator tuned for hook, tone, and hashtag research.", stars: 74, forks: 9 },
  { name: "smart-proposal-builder", desc: "AI-driven proposal generator with scoping, pricing, and case-study injection.", stars: 61, forks: 7 },
];

export const OpenSource = () => (
  <section id="opensource" className="container-custom section-padding">
    <SectionHeader
      eyebrow="Open Source"
      title="Building in public, one repo at a time."
      description="Pinned repositories from my GitHub — tools, agents, and utilities I use and share."
    />

    <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
      {repos.map((r, i) => (
        <Reveal key={r.name} delay={i * 60}>
          <a
            href="https://github.com/mahmoudali002"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex h-full flex-col rounded-3xl border border-white/5 bg-surface p-6 transition hover:-translate-y-1 hover:border-primary/30"
          >
            <div className="mb-3 flex items-center gap-2">
              <Github className="h-4 w-4 text-muted-foreground" />
              <span className="font-heading text-sm font-semibold text-foreground">{r.name}</span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{r.desc}</p>
            <div className="mt-6 flex items-center gap-4 pt-4 border-t border-white/5 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Star className="h-3.5 w-3.5" /> {r.stars}</span>
              <span className="inline-flex items-center gap-1"><GitFork className="h-3.5 w-3.5" /> {r.forks}</span>
            </div>
          </a>
        </Reveal>
      ))}
    </div>

    <Reveal delay={200} className="mt-8">
      <div className="rounded-3xl border border-white/5 bg-surface p-6">
        <div className="mb-4 text-xs font-medium uppercase tracking-widest text-muted-foreground">Contribution activity</div>
        <div className="grid grid-cols-[repeat(52,minmax(0,1fr))] gap-[3px]">
          {Array.from({ length: 52 * 7 }).map((_, i) => {
            const v = (Math.sin(i * 0.7) + 1) / 2;
            const level = v < 0.2 ? 0 : v < 0.4 ? 1 : v < 0.6 ? 2 : v < 0.8 ? 3 : 4;
            const bg = ["bg-white/[0.03]", "bg-primary/20", "bg-primary/40", "bg-primary/60", "bg-primary/90"][level];
            return <span key={i} className={`h-2.5 w-full rounded-[2px] ${bg}`} />;
          })}
        </div>
      </div>
    </Reveal>
  </section>
);

export default OpenSource;