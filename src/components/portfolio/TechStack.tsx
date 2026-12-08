import { TECH_STACK } from "@/lib/portfolio-data";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export const TechStack = () => (
  <section id="stack" className="container-custom section-padding">
    <SectionHeader
      eyebrow="Technical Expertise"
      title="A modern stack for AI-native product work."
      description="Battle-tested tools across AI, generative media, frontend, backend, and cloud."
    />

    <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {TECH_STACK.map((g, i) => (
        <Reveal key={g.group} delay={i * 60}>
          <div className="h-full rounded-3xl border border-white/5 bg-surface p-6">
            <div className="mb-4 flex items-center gap-2">
              <div className="h-1 w-6 rounded-full bg-gradient-primary" />
              <h3 className="font-heading text-sm font-semibold uppercase tracking-[0.15em] text-muted-foreground">
                {g.group}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary/40 hover:bg-primary/10 hover:text-primary-glow"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export default TechStack;