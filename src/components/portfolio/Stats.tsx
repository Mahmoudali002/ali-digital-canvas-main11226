import CountUp from "./CountUp";
import Reveal from "./Reveal";
import { STATS } from "@/lib/portfolio-data";

export const Stats = () => (
  <section className="container-custom py-16">
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
      {STATS.map((s, i) => (
        <Reveal key={s.label} delay={i * 60}>
          <div className="group relative overflow-hidden rounded-3xl border border-white/5 bg-surface p-6 text-center transition-all hover:border-primary/30">
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-br from-primary/10 to-accent/5" />
            <div className="relative">
              <div className="font-heading text-4xl font-bold text-gradient-primary md:text-5xl">
                <CountUp end={s.value} />
                {s.suffix}
              </div>
              <div className="mt-2 text-[10px] font-medium uppercase tracking-[0.2em] text-muted-foreground">
                {s.label}
              </div>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
);

export default Stats;