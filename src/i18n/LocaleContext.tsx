import { useCallback, useEffect, useMemo, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ar } from "./ar";
import { LocaleContext, type LocaleContextValue } from "./context";
import { en } from "./en";
import { DEFAULT_LOCALE, type Locale, type TranslationDictionary } from "./types";
import {
  applyDocumentLocale,
  getDirection,
  localizePath,
  persistLocale,
  swapLocaleInPath,
} from "./utils";

const DICTIONARIES: Record<Locale, TranslationDictionary> = { en, ar };

interface LocaleProviderProps {
  locale?: Locale;
  children: ReactNode;
}

export function LocaleProvider({ locale = DEFAULT_LOCALE, children }: LocaleProviderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const dir = getDirection(locale);

  useEffect(() => {
    applyDocumentLocale(locale);
    persistLocale(locale);
  }, [locale]);

  const switchLocale = useCallback(
    (nextLocale?: Locale) => {
      const target: Locale = nextLocale ?? (locale === "en" ? "ar" : "en");
      applyDocumentLocale(target);
      persistLocale(target);
      const nextUrl = swapLocaleInPath(
        location.pathname,
        target,
        location.search,
        location.hash,
      );
      navigate(nextUrl);
    },
    [locale, location.hash, location.pathname, location.search, navigate],
  );

  const buildLocalizedPath = useCallback(
    (subPath = "/") => localizePath(locale, subPath),
    [locale],
  );

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale,
      dir,
      isRtl: dir === "rtl",
      t: DICTIONARIES[locale],
      switchLocale,
      localizedPath: buildLocalizedPath,
    }),
    [locale, dir, switchLocale, buildLocalizedPath],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
