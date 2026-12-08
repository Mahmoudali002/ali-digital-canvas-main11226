import { lazy } from "react";
import { useParams } from "react-router-dom";
import { LocaleProvider } from "@/i18n/LocaleContext";
import { isSupportedLocale, resolvePreferredLocale } from "@/i18n/utils";
import SiteLayout from "./SiteLayout";

const NotFound = lazy(() => import("@/pages/NotFound"));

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
