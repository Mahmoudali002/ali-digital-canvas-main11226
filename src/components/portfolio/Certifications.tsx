import { CERTIFICATIONS } from "@/lib/portfolio-data";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export const Certifications = () => (
  <section id="certifications" className="container-custom section-padding">
    <SectionHeader
      eyebrow="Certifications"
      title="Continuous learning, verified."
    />
    <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-2">
      {CERTIFICATIONS.map((c, i) => {
        const Icon = c.icon;
        return (
          <Reveal key={c.title} delay={i * 60}>
            <div className="group relative flex items-center gap-4 overflow-hidden rounded-3xl border border-white/5 bg-surface p-6 transition hover:border-primary/30">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground shadow-glow">
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <div className="font-heading text-sm font-semibold text-foreground">{c.title}</div>
                <div className="mt-0.5 text-xs text-muted-foreground">{c.org} • {c.year}</div>
              </div>
            </div>
          </Reveal>
        );
      })}
    </div>
  </section>
);

export default Certifications;