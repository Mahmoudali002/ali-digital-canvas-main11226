import { Mail, Phone, MapPin, ArrowUpRight, Send } from "lucide-react";
import { PERSONAL, SOCIALS } from "@/lib/portfolio-data";
import Reveal from "./Reveal";

export const Contact = () => (
  <section id="contact" className="container-custom section-padding">
    <Reveal>
      <div className="relative overflow-hidden rounded-[40px] border border-white/5 bg-surface p-8 md:p-16">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/15 via-transparent to-accent/15" />
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/25 blur-[100px]" />
        <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-accent/25 blur-[100px]" />

        <div className="relative grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_8px_hsl(var(--accent))]" />
              <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-muted-foreground">
                Available for new projects
              </span>
            </div>
            <h2 className="mt-6 font-heading text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl">
              Let's build something <span className="text-gradient-primary">amazing</span> together.
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">
              Whether you need an AI application, intelligent automation, branding, or cinematic AI content — I'd love to collaborate.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${PERSONAL.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3.5 font-heading text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-90"
              >
                <Send className="h-4 w-4" /> Start a Project
              </a>
              {SOCIALS.filter((s) => s.name !== "Email").map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-foreground hover:bg-white/[0.08]"
                  >
                    <Icon className="h-4 w-4" /> {s.name}
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-3">
            {[
              { icon: Mail, label: "Email", value: PERSONAL.email, href: `mailto:${PERSONAL.email}` },
              { icon: Phone, label: "Phone", value: PERSONAL.phone, href: `tel:${PERSONAL.phone}` },
              { icon: MapPin, label: "Location", value: PERSONAL.location },
            ].map((row) => {
              const Icon = row.icon;
              const inner = (
                <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition hover:bg-white/[0.06]">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary-glow">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{row.label}</div>
                    <div className="mt-0.5 font-heading text-sm font-semibold text-foreground">{row.value}</div>
                  </div>
                  {row.href && <ArrowUpRight className="h-4 w-4 text-muted-foreground" />}
                </div>
              );
              return row.href ? (
                <a key={row.label} href={row.href} className="block">
                  {inner}
                </a>
              ) : (
                <div key={row.label}>{inner}</div>
              );
            })}
          </div>
        </div>
      </div>
    </Reveal>
  </section>
);

export default Contact;