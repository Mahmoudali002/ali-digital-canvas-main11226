import { SERVICES } from "@/lib/portfolio-data";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export const Services = () => (
  <section id="services" className="container-custom section-padding">
    <SectionHeader
      eyebrow="What I Build"
      title="Six focused practices, one AI-native studio."
      description="From full-stack AI applications to cinematic AI campaigns, everything is designed to ship, scale, and stay on brand."
    />

    <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
      {SERVICES.map((s, i) => {
        const Icon = s.icon;
        const accent = s.accent === "violet" ? "text-primary" : "text-accent";
        const accentBg = s.accent === "violet" ? "bg-primary/10" : "bg-accent/10";
        const gradient =
          s.accent === "violet"
            ? "from-primary/15 to-transparent"
            : "from-accent/15 to-transparent";
        return (
          <Reveal key={s.title} delay={i * 60} className={s.span}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/5 bg-surface p-7 transition-all duration-500 hover:-translate-y-1 hover:border-primary/30">
              <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 transition-opacity duration-500 group-hover:opacity-100`} />
              <div className={`mb-6 inline-flex h-11 w-11 items-center justify-center rounded-xl ${accentBg}`}>
                <Icon className={`h-5 w-5 ${accent}`} />
              </div>
              <h3 className="font-heading text-xl font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.summary}</p>
              <ul className="mt-5 space-y-1.5">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className={`h-1 w-1 rounded-full ${s.accent === "violet" ? "bg-primary" : "bg-accent"}`} />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        );
      })}
    </div>
  </section>
);

export default Services;