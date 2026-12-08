import { useParams } from "react-router-dom";
import { LocaleProvider } from "@/i18n/LocaleContext";
import { isSupportedLocale, resolvePreferredLocale } from "@/i18n/utils";
import NotFound from "@/pages/NotFound";
import SiteLayout from "./SiteLayout";

export function LocaleLayout() {
  const { locale } = useParams<{ locale: string }>();

  if (!isSupportedLocale(locale)) {
    return (
      <LocaleProvider locale={resolvePreferredLocale()}>
        <NotFound />
      </LocaleProvider>
    );
  }

  return (
    <LocaleProvider locale={locale}>
      <SiteLayout />
    </LocaleProvider>
  );
}

export default LocaleLayout;
