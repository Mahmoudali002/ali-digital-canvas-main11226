import { useState } from "react";
import { Github, ExternalLink, Palette, ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project, type ProjectCategory } from "@/lib/portfolio-data";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const CATEGORIES: (ProjectCategory | "All")[] = ["All", "AI Applications", "AI Agents", "Creative AI"];

const ProjectCard = ({ p }: { p: Project }) => (
  <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/5 bg-surface transition-all duration-500 hover:-translate-y-1 hover:border-primary/30">
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
      <img
        src={p.image}
        alt={p.title}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
      <span className="absolute left-4 top-4 inline-flex items-center rounded-full border border-white/15 bg-black/40 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-foreground/80 backdrop-blur">
        {p.category}
      </span>
    </div>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="font-heading text-lg font-semibold text-foreground">{p.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <span key={s} className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-[10px] text-muted-foreground">
            {s}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2 pt-4 border-t border-white/5">
        {p.links?.github && (
          <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-foreground hover:bg-white/[0.06]">
            <Github className="h-3.5 w-3.5" /> GitHub
          </a>
        )}
        {p.links?.behance && (
          <a href={p.links.behance} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-1.5 text-xs text-foreground hover:bg-white/[0.06]">
            <Palette className="h-3.5 w-3.5" /> Behance
          </a>
        )}
        {p.links?.demo && (
          <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1.5 rounded-lg bg-gradient-primary px-3 py-1.5 text-xs font-medium text-primary-foreground shadow-glow hover:opacity-90">
            <ExternalLink className="h-3.5 w-3.5" /> Live Demo
          </a>
        )}
        {!p.links?.demo && (
          <span className="ml-auto inline-flex items-center gap-1 text-xs text-muted-foreground transition-transform group-hover:translate-x-0.5">
            View <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    </div>
  </article>
);

export const Projects = () => {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const filtered = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="container-custom section-padding">
      <SectionHeader
        eyebrow="Featured Projects"
        title="Selected work across applications, agents, and creative AI."
        description="A curated look at what I've shipped — engineered systems and creative campaigns, side by side."
      />

      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-4 py-2 text-xs font-medium transition ${
              filter === c
                ? "border-primary/40 bg-primary/10 text-primary-glow"
                : "border-white/10 bg-white/[0.02] text-muted-foreground hover:text-foreground"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p, i) => (
          <Reveal key={`${p.category}-${p.title}-${i}`} delay={(i % 6) * 60}>
            <ProjectCard p={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default Projects;