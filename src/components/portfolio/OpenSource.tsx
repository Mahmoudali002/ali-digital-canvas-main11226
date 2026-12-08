import { Github, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export interface OpenSourceRepo {
  name: string;
  desc: string;
  url: string;
}

// Fabricated star/fork counts and the synthetic sine-wave contribution graph were removed
// per Phase 1B policy. Populate with verified public repository URLs in Phase 2.
const VERIFIED_REPOS: OpenSourceRepo[] = [];

export const OpenSource = () => {
  if (VERIFIED_REPOS.length === 0) {
    return null;
  }

  return (
    <section id="opensource" className="container-custom section-padding">
      <SectionHeader
        eyebrow="Open Source"
        title="Building in public, one repo at a time."
        description="Verified public repositories from my GitHub."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
        {VERIFIED_REPOS.map((r, i) => (
          <Reveal key={r.name} delay={i * 60}>
            <a
              href={r.url}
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
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default OpenSource;
