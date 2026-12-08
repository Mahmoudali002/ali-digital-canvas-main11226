import { useEffect, useState } from "react";
import { Download, Globe, Menu, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";

export function SiteNavbar() {
  const { locale, t, switchLocale, localizedPath } = useLocale();
  const repo = useContentRepository();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const profile = repo.getProfile(locale);
  const navItems = repo.getNavigation(locale);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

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
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-foreground focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-background"
      >
        {t.common.skipToContent}
      </a>

      <div className="container-custom">
        <nav
          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all ${
            scrolled
              ? "border-white/10 bg-surface/80 backdrop-blur-xl shadow-elegant"
              : "border-transparent bg-background/40 backdrop-blur-md"
          }`}
          aria-label={t.nav.primaryAria}
        >
          <Link to={localizedPath("/")} className="flex items-center gap-2.5 font-heading text-sm font-semibold">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-primary text-primary-foreground">
              {profile.monogram}
            </span>
            <span className="hidden sm:inline text-foreground">{profile.name}</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={localizedPath(item.path)}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-1.5 text-sm transition ${
                      isActive
                        ? "bg-primary/15 text-primary-glow font-medium"
                        : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => switchLocale()}
              aria-label={t.common.switchLanguageAria}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary/40 hover:bg-white/[0.08]"
            >
              <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{t.common.switchLanguageLabel}</span>
            </button>

            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-foreground hover:bg-white/[0.06]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              {t.common.downloadResume}
            </a>

            <Link
              to={localizedPath("/contact")}
              className="hidden md:inline-flex rounded-lg bg-foreground px-4 py-1.5 text-sm font-medium text-background hover:bg-foreground/90"
            >
              {t.common.contactMe}
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={t.common.toggleMenu}
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 lg:hidden"
            >
              {open ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {open && (
          <div
            id="mobile-nav-menu"
            className="mt-2 rounded-2xl border border-white/10 bg-surface/95 p-4 backdrop-blur-xl lg:hidden"
          >
            <ul className="grid gap-1">
              {navItems.map((item) => (
                <li key={item.key}>
                  <NavLink
                    to={localizedPath(item.path)}
                    end={item.path === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2 text-start text-sm ${
                        isActive
                          ? "bg-primary/15 font-medium text-primary-glow"
                          : "text-foreground hover:bg-white/[0.05]"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={profile.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-lg bg-foreground px-3 py-2 text-sm font-medium text-background"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" /> {t.common.downloadResume}
                </a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}

export default SiteNavbar;
