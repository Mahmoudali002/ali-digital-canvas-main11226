import { Link } from "react-router-dom";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";
import { getSocialIcon } from "./icons";

export function SiteFooter() {
  const { locale, t, localizedPath } = useLocale();
  const repo = useContentRepository();
  const profile = repo.getProfile(locale);
  const navItems = repo.getNavigation(locale);
  const socials = repo.getSocials(locale);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/70">
      <div className="container-custom py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="text-start md:col-span-5">
            <Link
              to={localizedPath("/")}
              className="inline-flex items-center gap-2.5 font-heading text-lg font-semibold text-foreground"
            >
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-primary text-xs font-bold text-primary-foreground shadow-sm">
                {profile.monogram}
              </span>
              <span>{profile.name}</span>
            </Link>
            <p className="mt-2 text-xs font-medium text-primary">{profile.roleBadge}</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              {profile.tagline}
            </p>
          </div>

          <div className="text-start md:col-span-3">
            <div className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {t.footer.navigateHeading}
            </div>
            <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-1">
              {navItems.map((item) => (
                <li key={item.key}>
                  <Link
                    to={localizedPath(item.path)}
                    className="text-sm text-muted-foreground transition hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-start md:col-span-4">
            <div className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              {t.footer.connectHeading}
            </div>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => {
                const Icon = getSocialIcon(s.icon);
                const isExternal = s.url.startsWith("http");
                return (
                  <a
                    key={s.id}
                    href={s.url}
                    {...(isExternal ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={s.name}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-border bg-surface-elevated text-muted-foreground transition hover:border-primary/40 hover:text-primary"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">{profile.location}</p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 md:flex-row">
          <div className="text-xs text-muted-foreground">
            © {currentYear} {profile.name}. {t.footer.rightsReserved}
          </div>
          <div className="text-xs text-muted-foreground">
            {t.footer.builtNoteLead.replace("{year}", String(currentYear))}{" "}
            <span className="font-medium text-gradient-primary">{t.footer.builtNoteAccent}</span>{" "}
            {t.footer.builtNoteTrail}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
