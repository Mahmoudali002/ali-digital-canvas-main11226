import { PERSONAL } from "@/lib/portfolio-data";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";

const pillars = [
  { k: "Software", v: "Full-stack engineering across React, Node, and Python." },
  { k: "Generative AI", v: "LLM orchestration, RAG, agents, and vision models." },
  { k: "Creative", v: "Brand systems, campaigns, and cinematic AI content." },
  { k: "Automation", v: "Business, marketing, and content workflows at scale." },
];

export const About = () => (
  <section id="about" className="container-custom section-padding">
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
      <Reveal className="lg:col-span-5">
        <div className="relative overflow-hidden rounded-[32px] border border-white/5 bg-surface p-4">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
          <img
            src={PERSONAL.avatar}
            alt="Portrait of Mahmoud Ali"
            width={896}
            height={1200}
            loading="lazy"
            decoding="async"
            className="relative z-10 aspect-[4/5] w-full rounded-2xl object-cover"
          />
          <div className="absolute -bottom-4 -right-4 h-40 w-40 rounded-full bg-primary/30 blur-3xl" />
        </div>
      </Reveal>

      <div className="flex flex-col gap-8 lg:col-span-7">
        <SectionHeader
          eyebrow="About Me"
          title="Building at the intersection of engineering, AI, and design."
          description="I'm Mahmoud Ali — a Generative AI Engineer and Creative Technologist based in Cairo. My work sits between software, prompt systems, automation, and cinematic AI visuals. I help startups and agencies turn ambitious ideas into shipping AI-powered products, campaigns, and workflows."
        />

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {pillars.map((p, i) => (
            <Reveal key={p.k} delay={i * 80}>
              <div className="rounded-2xl border border-white/5 bg-surface p-5">
                <div className="mb-1 font-heading text-sm font-semibold text-foreground">{p.k}</div>
                <div className="text-sm text-muted-foreground">{p.v}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;