import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  SUPPORTED_LOCALES,
  type Direction,
  type Locale,
} from "./types";

export function isSupportedLocale(value: string | undefined): value is Locale {
  return value !== undefined && (SUPPORTED_LOCALES as readonly string[]).includes(value);
}

export function getDirection(locale: Locale): Direction {
  return locale === "ar" ? "rtl" : "ltr";
}

export function getStoredLocale(): Locale | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return raw && isSupportedLocale(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function persistLocale(locale: Locale): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  const candidates = Array.isArray(navigator.languages) && navigator.languages.length > 0
    ? navigator.languages
    : [navigator.language];

  for (const candidate of candidates) {
    if (!candidate) continue;
    const normalized = candidate.toLowerCase();
    if (normalized.startsWith("ar")) return "ar";
    if (normalized.startsWith("en")) return "en";
  }

  return DEFAULT_LOCALE;
}

export function resolvePreferredLocale(): Locale {
  return getStoredLocale() ?? detectBrowserLocale();
}

export function localizePath(locale: Locale, subPath = "/"): string {
  const cleaned = subPath.startsWith("/") ? subPath : `/${subPath}`;
  if (cleaned === "/" || cleaned === "") {
    return `/${locale}/`;
  }
  return `/${locale}${cleaned}`;
}

export function swapLocaleInPath(
  pathname: string,
  targetLocale: Locale,
  search = "",
  hash = "",
): string {
  const segments = pathname.split("/").filter(Boolean);
  let rest = "";

  if (segments.length > 0 && isSupportedLocale(segments[0])) {
    rest = segments.slice(1).join("/");
  } else {
    rest = segments.join("/");
  }

  const nextPath = rest ? `/${targetLocale}/${rest}` : `/${targetLocale}/`;
  return `${nextPath}${search}${hash}`;
}

export function applyDocumentLocale(locale: Locale): void {
  if (typeof document === "undefined") return;
  const dir = getDirection(locale);
  document.documentElement.lang = locale;
  document.documentElement.dir = dir;
}
