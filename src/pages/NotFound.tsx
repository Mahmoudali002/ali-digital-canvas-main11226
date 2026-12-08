import { useContext, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { LocaleContext } from "@/i18n/context";
import { en } from "@/i18n/en";

const NotFound = () => {
  const location = useLocation();
  const localeCtx = useContext(LocaleContext);
  const copy = localeCtx ? localeCtx.t.notFound : en.notFound;
  const homePath = localeCtx ? localeCtx.localizedPath("/") : "/";
  const projectsPath = localeCtx ? localeCtx.localizedPath("/projects") : "/en/projects";

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.title = localeCtx
        ? localeCtx.locale === "ar"
          ? "404 — الصفحة غير موجودة | محمود علي"
          : "404 — Page Not Found | Mahmoud Ali"
        : "404 — Page Not Found | Mahmoud Ali";
    }
    if (import.meta.env.DEV) {
      console.error("404 — route not found:", location.pathname);
    }
  }, [localeCtx, location.pathname]);

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-6 text-foreground">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -top-24 -start-24 h-[45vh] w-[45vh] rounded-full bg-primary/15 blur-[130px]" />
        <div className="absolute -bottom-24 -end-24 h-[45vh] w-[45vh] rounded-full bg-accent/15 blur-[130px]" />
      </div>
      <div className="relative z-10 text-center">
        <div className="font-heading text-[7rem] font-bold leading-none tracking-tighter text-gradient-primary md:text-[11rem]">
          {copy.code}
        </div>
        <h1 className="mt-3 font-heading text-2xl font-semibold text-foreground">{copy.title}</h1>
        <p className="mx-auto mt-3 max-w-md text-muted-foreground">{copy.description}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            to={homePath}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 font-heading text-sm font-semibold text-primary-foreground shadow-glow hover:opacity-90"
          >
            <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            <span>{copy.backHome}</span>
          </Link>
          {localeCtx && (
            <Link
              to={projectsPath}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-6 py-3 font-heading text-sm font-medium text-foreground hover:bg-white/[0.08]"
            >
              {copy.browseProjects}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotFound;
