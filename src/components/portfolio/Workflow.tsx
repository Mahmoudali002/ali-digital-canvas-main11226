import { AI_WORKFLOW, CREATIVE_PIPELINE } from "@/lib/portfolio-data";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const Timeline = ({ steps, accent }: { steps: string[]; accent: "primary" | "accent" }) => {
  const bg = accent === "primary" ? "bg-primary/10" : "bg-accent/10";
  const fg = accent === "primary" ? "text-primary-glow" : "text-accent";
  const to = accent === "primary" ? "to-primary/40" : "to-accent/40";
  return (
    <ol className="relative space-y-3">
      {steps.map((step, i) => (
        <Reveal
          as="li"
          key={step}
          delay={i * 60}
          className="group relative flex items-center gap-4 rounded-2xl border border-white/5 bg-surface p-4 transition-all hover:border-primary/30"
        >
          <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg font-heading text-xs font-semibold ${bg} ${fg}`}>
            {String(i + 1).padStart(2, "0")}
          </div>
          <div className="flex-1">
            <div className="font-heading text-sm font-semibold text-foreground">{step}</div>
          </div>
          <div className={`h-px w-6 bg-gradient-to-r from-transparent ${to} transition-all group-hover:w-10`} />
        </Reveal>
      ))}
    </ol>
  );
};

export const Workflow = () => (
  <section id="workflow" className="container-custom section-padding">
    <SectionHeader
      eyebrow="Process"
      title="How I move from idea to shipped result."
      description="Two parallel pipelines — one for AI engineering, one for creative production — both designed to compound value with every step."
    />

    <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
      <Reveal>
        <div className="rounded-3xl border border-white/5 bg-surface p-6 md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-1 w-8 rounded-full bg-primary" />
            <h3 className="font-heading text-lg font-semibold text-foreground">AI Workflow</h3>
          </div>
          <Timeline steps={AI_WORKFLOW} accent="primary" />
        </div>
      </Reveal>
      <Reveal delay={100}>
        <div className="rounded-3xl border border-white/5 bg-surface p-6 md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="h-1 w-8 rounded-full bg-accent" />
            <h3 className="font-heading text-lg font-semibold text-foreground">Creative Pipeline</h3>
          </div>
          <Timeline steps={CREATIVE_PIPELINE} accent="accent" />
        </div>
      </Reveal>
    </div>
  </section>
);

export default Workflow;