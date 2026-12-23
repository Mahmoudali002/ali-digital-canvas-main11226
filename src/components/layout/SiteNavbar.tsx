import { useEffect, useState } from "react";
import { Download, Globe, Menu, Moon, Sun, X } from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";
import { useTheme } from "@/theme/use-theme";
import { assetUrl } from "@/lib/asset-url";

export function SiteNavbar() {
  const { locale, t, switchLocale, localizedPath } = useLocale();
  const { theme, toggleTheme } = useTheme();
  const repo = useContentRepository();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const profile = repo.getProfile(locale);
  const navItems = repo.getNavigation(locale);
  const themeToggleLabel =
    theme === "dark" ? t.common.switchToLightTheme : t.common.switchToDarkTheme;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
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
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2.5" : "py-4"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary-foreground"
      >
        {t.common.skipToContent}
      </a>

      <div className="container-custom">
        <nav
          className={`flex items-center justify-between rounded-2xl border px-4 py-2.5 transition-all ${
            scrolled
              ? "border-border bg-surface/92 shadow-elegant backdrop-blur-xl"
              : "border-border/60 bg-surface/75 backdrop-blur-md"
          }`}
          aria-label={t.nav.primaryAria}
        >
          <Link
            to={localizedPath("/")}
            className="flex items-center gap-2.5 font-heading text-sm font-semibold text-foreground"
          >
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-primary text-xs font-bold tracking-wide text-primary-foreground shadow-sm">
              {profile.monogram}
            </span>
            <span className="hidden whitespace-nowrap sm:inline">{profile.name}</span>
          </Link>

          <ul className="hidden items-center gap-0.5 lg:flex">
            {navItems.map((item) => (
              <li key={item.key}>
                <NavLink
                  to={localizedPath(item.path)}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `rounded-lg px-2.5 py-1.5 text-sm whitespace-nowrap transition ${
                      isActive
                        ? "bg-primary/12 font-semibold text-primary"
                        : "text-muted-foreground hover:bg-surface-elevated hover:text-foreground"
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
              onClick={toggleTheme}
              aria-label={themeToggleLabel}
              title={themeToggleLabel}
              className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface-elevated text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => switchLocale()}
              aria-label={t.common.switchLanguageAria}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3 text-xs font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <Globe className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{t.common.switchLanguageLabel}</span>
            </button>

            {profile.cvUrl && (
              <a
                href={assetUrl(profile.cvUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-9 items-center gap-1.5 whitespace-nowrap rounded-lg border border-border bg-surface-elevated px-3 text-xs font-medium text-foreground transition hover:border-primary/40 xl:inline-flex"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.common.downloadResume}</span>
              </a>
            )}

            <Link
              to={localizedPath("/contact")}
              className="hidden h-9 items-center whitespace-nowrap rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90 md:inline-flex"
            >
              {t.common.contactMe}
            </Link>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={t.common.toggleMenu}
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
              className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface-elevated text-foreground lg:hidden"
            >
              {open ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {open && (
          <div
            id="mobile-nav-menu"
            className="mt-2 rounded-2xl border border-border bg-surface/98 p-4 shadow-elegant backdrop-blur-xl lg:hidden"
          >
            <ul className="grid gap-1">
              {navItems.map((item) => (
                <li key={item.key}>
                  <NavLink
                    to={localizedPath(item.path)}
                    end={item.path === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3.5 py-2.5 text-start text-sm transition ${
                        isActive
                          ? "bg-primary/12 font-semibold text-primary"
                          : "text-foreground hover:bg-surface-elevated"
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
              <li className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
                <Link
                  to={localizedPath("/contact")}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center rounded-lg bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  {t.common.contactMe}
                </Link>
                {profile.cvUrl && (
                  <a
                    href={assetUrl(profile.cvUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 rounded-lg border border-border bg-surface-elevated px-3.5 py-2.5 text-sm font-medium text-foreground"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{t.common.downloadResume}</span>
                  </a>
                )}
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}

export default SiteNavbar;
