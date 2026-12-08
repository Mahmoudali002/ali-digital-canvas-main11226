import { useContext } from "react";
import { LocaleContext } from "@/i18n/context";
import { en } from "@/i18n/en";

export function PageLoader() {
  const localeCtx = useContext(LocaleContext);
  const label = localeCtx ? localeCtx.t.common.loadingPage : en.common.loadingPage;

  return (
    <div
      role="status"
      aria-live="polite"
      className="container-custom flex min-h-[60vh] flex-col items-center justify-center gap-4 pt-28 pb-20"
    >
      <div
        className="h-8 w-8 animate-spin rounded-full border-2 border-primary/25 border-t-primary"
        aria-hidden="true"
      />
      <span className="text-sm font-medium text-muted-foreground">{label}</span>
    </div>
  );
}

export default PageLoader;
