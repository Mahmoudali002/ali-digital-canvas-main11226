import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import type { RouteKey } from "@/content/types";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";
import { swapLocaleInPath } from "@/i18n/utils";

interface SeoHeadProps {
  routeKey: RouteKey;
  titleOverride?: string;
  descriptionOverride?: string;
}

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) {
      el.setAttribute("hreflang", hreflang);
    }
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export function SeoHead({ routeKey, titleOverride, descriptionOverride }: SeoHeadProps) {
  const { locale } = useLocale();
  const repo = useContentRepository();
  const location = useLocation();

  const meta = repo.getSeo(locale, routeKey);
  const title = titleOverride ?? meta.title;
  const description = descriptionOverride ?? meta.description;

  useEffect(() => {
    if (typeof document === "undefined") return;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", meta.ogType);
    upsertMeta("property", "og:locale", locale === "ar" ? "ar_EG" : "en_US");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);

    const origin =
      typeof window !== "undefined" && window.location.origin && window.location.origin !== "null"
        ? window.location.origin
        : "";
    const enPath = swapLocaleInPath(location.pathname, "en");
    const arPath = swapLocaleInPath(location.pathname, "ar");
    const canonicalPath = locale === "ar" ? arPath : enPath;

    upsertLink("canonical", `${origin}${canonicalPath}`);
    upsertLink("alternate", `${origin}${enPath}`, "en");
    upsertLink("alternate", `${origin}${arPath}`, "ar");
    upsertLink("alternate", `${origin}${enPath}`, "x-default");
  }, [description, locale, location.pathname, meta.ogType, title]);

  return null;
}

export default SeoHead;
