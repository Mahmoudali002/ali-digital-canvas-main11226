import { BASE_PATH, assetUrl } from "@/lib/asset-url";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import type { ArticleRecord, CaseStudyRecord, RouteKey } from "@/content/types";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";
import { swapLocaleInPath } from "@/i18n/utils";

interface SeoHeadProps {
  routeKey: RouteKey;
  titleOverride?: string;
  descriptionOverride?: string;
  caseStudy?: CaseStudyRecord;
  article?: ArticleRecord;
}

const JSON_LD_SELECTOR = 'script[type="application/ld+json"][data-seo-jsonld="portfolio"]';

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

function upsertJsonLd(graph: Record<string, unknown>[]): void {
  let script = document.head.querySelector(JSON_LD_SELECTOR);
  if (!script) {
    script = document.createElement("script");
    script.setAttribute("type", "application/ld+json");
    script.setAttribute("data-seo-jsonld", "portfolio");
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  });
}

export function SeoHead({
  routeKey,
  titleOverride,
  descriptionOverride,
  caseStudy,
  article,
}: SeoHeadProps) {
  const { locale } = useLocale();
  const repo = useContentRepository();
  const location = useLocation();

  const meta = repo.getSeo(locale, routeKey);
  const profile = repo.getProfile(locale);
  const socials = repo.getSocials(locale);
  const title = titleOverride ?? meta.title;
  const description = descriptionOverride ?? meta.description;

  // Link previews (WhatsApp, LinkedIn, X) are always English, whatever the page
  // language: the shared card reads the same for every audience.
  const enProfile = repo.getProfile("en");
  const enCaseStudy = caseStudy
    ? repo.getPublishedCaseStudyBySlug("en", caseStudy.slug)
    : null;
  const enArticle = article ? repo.getArticleBySlug("en", article.slug) : null;
  const previewTitle = enCaseStudy
    ? `${enCaseStudy.title} — ${enProfile.name}`
    : enArticle
      ? `${enArticle.title} — ${enProfile.name}`
      : repo.getSeo("en", routeKey).title;
  const previewDescription = enCaseStudy
    ? enCaseStudy.shortSummary
    : enArticle
      ? enArticle.description
      : repo.getSeo("en", routeKey).description;

  useEffect(() => {
    if (typeof document === "undefined") return;

    const origin =
      typeof window !== "undefined" && window.location.origin && window.location.origin !== "null"
        ? window.location.origin
        : "";
    const siteBase = `${origin}${BASE_PATH}`;
    const enPath = swapLocaleInPath(location.pathname, "en");
    const arPath = swapLocaleInPath(location.pathname, "ar");
    const canonicalPath = locale === "ar" ? arPath : enPath;
    const canonicalUrl = `${siteBase}${canonicalPath}`;
    const ogImageUrl = `${siteBase}/og/og-en.png`;

    document.title = title;
    upsertMeta("name", "description", description);
    upsertMeta("property", "og:site_name", profile.name);
    upsertMeta("property", "og:title", previewTitle);
    upsertMeta("property", "og:description", previewDescription);
    upsertMeta("property", "og:type", meta.ogType);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("property", "og:locale", "en_US");
    upsertMeta("property", "og:locale:alternate", "ar_EG");
    upsertMeta("property", "og:image", ogImageUrl);
    upsertMeta("property", "og:image:width", "1200");
    upsertMeta("property", "og:image:height", "630");
    upsertMeta("property", "og:image:alt", previewTitle);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", previewTitle);
    upsertMeta("name", "twitter:description", previewDescription);
    upsertMeta("name", "twitter:image", ogImageUrl);

    upsertLink("canonical", canonicalUrl);
    upsertLink("alternate", `${siteBase}${enPath}`, "en");
    upsertLink("alternate", `${siteBase}${arPath}`, "ar");
    upsertLink("alternate", `${siteBase}${enPath}`, "x-default");

    // Verified Schema.org JSON-LD (zero fabricated awards, ratings, or unverified credentials)
    const sameAs = socials
      .map((s) => s.url)
      .filter((url) => url.startsWith("https://"));

    const personEntity: Record<string, unknown> = {
      "@type": "Person",
      "@id": `${origin || ""}/#person`,
      name: profile.name,
      jobTitle: profile.titles.join(" | "),
      worksFor: {
        "@type": "Organization",
        name: "Mobile Magic",
      },
      email: `mailto:${profile.email}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Cairo",
        addressCountry: "EG",
      },
      image: `${origin}${assetUrl(profile.portrait.src)}`,
      sameAs,
    };

    const websiteEntity: Record<string, unknown> = {
      "@type": "WebSite",
      "@id": `${origin || ""}/#website`,
      name: profile.name,
      url: `${origin}/${locale}/`,
      inLanguage: locale,
      description,
      author: { "@id": `${origin || ""}/#person` },
    };

    const graph: Record<string, unknown>[] = [personEntity, websiteEntity];

    if (caseStudy && caseStudy.status === "published") {
      const workEntity: Record<string, unknown> = {
        "@type": "CreativeWork",
        name: caseStudy.title,
        description: caseStudy.shortSummary,
        url: canonicalUrl,
        inLanguage: locale,
        author: { "@id": `${origin || ""}/#person` },
        keywords: caseStudy.toolsAndTechnologies.join(", "),
      };
      if (caseStudy.year) {
        workEntity.dateCreated = caseStudy.year;
      }
      graph.push(workEntity);
    }

    if (article && article.status === "published") {
      graph.push({
        "@type": "BlogPosting",
        "@id": `${canonicalUrl}#article`,
        headline: article.title,
        description: article.description,
        url: canonicalUrl,
        mainEntityOfPage: { "@type": "WebPage", "@id": canonicalUrl },
        datePublished: article.publishedAt,
        dateModified: article.updatedAt ?? article.publishedAt,
        inLanguage: locale,
        author: { "@id": `${origin || ""}/#person` },
        publisher: { "@id": `${origin || ""}/#person` },
        keywords: article.tags.join(", "),
      });
    }

    upsertJsonLd(graph);
  }, [
    article,
    caseStudy,
    description,
    locale,
    location.pathname,
    meta.ogType,
    profile.email,
    profile.name,
    profile.portrait.src,
    profile.titles,
    socials,
    title,
    previewDescription,
    previewTitle,
  ]);

  return null;
}

export default SeoHead;
