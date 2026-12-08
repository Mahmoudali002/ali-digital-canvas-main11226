import { PERSONAL, SOCIALS } from "@/lib/portfolio-data";

const nav = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#projects", label: "Projects" },
  { href: "#creative", label: "Creative" },
  { href: "#videos", label: "Videos" },
  { href: "#contact", label: "Contact" },
];

export const Footer = () => (
  <footer className="border-t border-white/5 bg-surface/50">
    <div className="container-custom py-14">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <a href="#top" className="flex items-center gap-2 font-heading text-lg font-semibold">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">MA</span>
            {PERSONAL.name}
          </a>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Generative AI Engineer and Creative Technologist. Available for select AI product and campaign engagements.
          </p>
        </div>

        <div className="md:col-span-3">
          <div className="mb-4 text-[10px] uppercase tracking-widest text-muted-foreground">Navigate</div>
          <ul className="grid grid-cols-2 gap-2 md:grid-cols-1">
            {nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="text-sm text-foreground/80 hover:text-foreground">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="mb-4 text-[10px] uppercase tracking-widest text-muted-foreground">Connect</div>
          <div className="flex flex-wrap gap-2">
            {SOCIALS.map((s) => {
              const Icon = s.icon;
              const isExternal = s.url.startsWith("http");
              return (
                <a
                  key={s.name}
                  href={s.url}
                  {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={s.name}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-foreground/80 transition hover:border-primary/30 hover:text-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 md:flex-row">
        <div className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} {PERSONAL.name}. All rights reserved.
        </div>
        <div className="text-xs text-muted-foreground">
          Built with <span className="text-gradient-primary">AI</span> — designed to ship.
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;