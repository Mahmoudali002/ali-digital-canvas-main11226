import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { PERSONAL } from "@/lib/portfolio-data";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#stack", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#workflow", label: "Workflow" },
  { href: "#videos", label: "Videos" },
  { href: "#contact", label: "Contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
      >
        Skip to main content
      </a>
      <div className="container-custom">
        <nav
          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all ${
            scrolled ? "border-white/10 bg-surface/70 backdrop-blur-xl shadow-elegant" : "border-transparent"
          }`}
          aria-label="Primary"
        >
          <a href="#top" className="flex items-center gap-2 font-heading text-sm font-semibold">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
              MA
            </span>
            <span className="hidden sm:inline text-foreground">{PERSONAL.name}</span>
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="rounded-lg px-3 py-1.5 text-sm text-muted-foreground transition hover:bg-white/[0.05] hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={PERSONAL.cv}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-foreground hover:bg-white/[0.06]"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
            <a
              href="#contact"
              className="hidden md:inline-flex rounded-lg bg-foreground px-4 py-1.5 text-sm font-medium text-background hover:bg-foreground/90"
            >
              Hire Me
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {open && (
          <div id="mobile-nav-menu" className="mt-2 rounded-2xl border border-white/10 bg-surface/95 p-4 backdrop-blur-xl lg:hidden">
            <ul className="grid gap-1">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2 text-sm text-foreground hover:bg-white/[0.05]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={PERSONAL.cv}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-foreground px-3 py-2 text-sm font-medium text-background"
                >
                  <Download className="h-3.5 w-3.5" /> Download Resume
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;