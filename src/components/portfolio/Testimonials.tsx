import { useEffect, useState } from "react";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "@/lib/portfolio-data";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

export const Testimonials = () => {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % TESTIMONIALS.length), 7000);
    return () => clearInterval(t);
  }, []);
  const current = TESTIMONIALS[i];
  return (
    <section className="container-custom section-padding">
      <SectionHeader eyebrow="Testimonials" title="Trusted by teams building the future." align="center" />
      <Reveal className="mt-14">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-white/5 bg-surface p-8 md:p-12">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
          <Quote className="relative h-8 w-8 text-primary" />
          <blockquote className="relative mt-6 font-heading text-xl leading-relaxed text-foreground md:text-2xl">
            "{current.quote}"
          </blockquote>
          <div className="relative mt-6 flex items-center justify-between">
            <div>
              <div className="font-heading text-sm font-semibold text-foreground">{current.name}</div>
              <div className="text-xs text-muted-foreground">{current.role}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setI((p) => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                aria-label="Previous"
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 hover:bg-white/[0.06]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setI((p) => (p + 1) % TESTIMONIALS.length)}
                aria-label="Next"
                className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 hover:bg-white/[0.06]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="relative mt-6 flex justify-center gap-1.5">
            {TESTIMONIALS.map((_, idx) => (
              <span
                key={idx}
                className={`h-1 rounded-full transition-all ${idx === i ? "w-8 bg-primary" : "w-2 bg-white/10"}`}
              />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
};

export default Testimonials;