import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";

/**
 * Post-build step for the bilingual portfolio.
 *
 * Every route gets its own static HTML shell whose <head> is already correct
 * before any JavaScript runs: page title and description in the page language,
 * English link previews (og / twitter), absolute preview image, and a canonical
 * URL with the trailing slash GitHub Pages actually serves. The sitemap and
 * robots.txt are generated from the same route list, so they can never drift
 * from the pages that exist.
 */

const dist = path.join(process.cwd(), "dist");
const base = (process.env.VITE_BASE || "/").replace(/\/+$/, "");
const site = (process.env.SITE_URL || "https://mahmoudali002.github.io/ali-digital-canvas-main11226")
  .trim()
  .replace(/\/+$/, "");

const LOCALES = ["en", "ar"];
const STATIC_ROUTES = [
  { key: "home", segment: "", changefreq: "weekly", priority: "1.0" },
  { key: "projects", segment: "projects", changefreq: "weekly", priority: "0.9" },
  { key: "articles", segment: "articles", changefreq: "weekly", priority: "0.8" },
  { key: "creative", segment: "creative", changefreq: "weekly", priority: "0.8" },
  { key: "about", segment: "about", changefreq: "monthly", priority: "0.8" },
  { key: "services", segment: "services", changefreq: "monthly", priority: "0.9" },
  { key: "contact", segment: "contact", changefreq: "monthly", priority: "0.8" },
];

/** Bundle the typed content modules so the shells are built from the real data. */
async function loadContent() {
  const outdir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-content-"));
  const bundles = {};
  for (const locale of LOCALES) {
    const outfile = path.join(outdir, `${locale}.mjs`);
    await build({
      entryPoints: [path.join(process.cwd(), "src", "content", locale, "index.ts")],
      bundle: true,
      format: "esm",
      platform: "node",
      outfile,
      logLevel: "silent",
    });
    const mod = await import(pathToFileURL(outfile).href);
    bundles[locale] = mod[`${locale}Content`];
  }
  return bundles;
}

const escAttr = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function setMeta(html, attr, key, value) {
  const tag = `<meta ${attr}="${key}" content="${escAttr(value)}" />`;
  const re = new RegExp(`<meta[^>]*?\\b${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*?>`);
  if (re.test(html)) return html.replace(re, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function removeMeta(html, attr, key) {
  const re = new RegExp(`\\s*<meta[^>]*?\\b${attr}="${key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"[^>]*?>`);
  return html.replace(re, "");
}

function renderShell(shellHtml, page) {
  let html = shellHtml;

  html = html.replace(
    /<html lang="[^"]*" dir="[^"]*"/,
    `<html lang="${page.locale}" dir="${page.locale === "ar" ? "rtl" : "ltr"}"`,
  );
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escAttr(page.title)}</title>`);

  html = setMeta(html, "name", "description", page.description);
  html = setMeta(html, "property", "og:site_name", page.siteName);
  html = setMeta(html, "property", "og:title", page.previewTitle);
  html = setMeta(html, "property", "og:description", page.previewDescription);
  html = setMeta(html, "property", "og:type", page.ogType);
  html = setMeta(html, "property", "og:url", page.canonical);
  html = setMeta(html, "property", "og:locale", "en_US");
  html = setMeta(html, "property", "og:locale:alternate", "ar_EG");
  html = setMeta(html, "property", "og:image", page.ogImage);
  html = setMeta(html, "property", "og:image:width", "1200");
  html = setMeta(html, "property", "og:image:height", "630");
  html = setMeta(html, "property", "og:image:alt", page.previewTitle);

  html = setMeta(html, "name", "twitter:card", "summary_large_image");
  html = setMeta(html, "name", "twitter:site", "@mahmoudali002");
  html = setMeta(html, "name", "twitter:title", page.previewTitle);
  html = setMeta(html, "name", "twitter:description", page.previewDescription);
  html = setMeta(html, "name", "twitter:image", page.ogImage);

  html = removeMeta(html, "name", "robots");
  if (page.noindex) {
    html = setMeta(html, "name", "robots", "noindex, follow");
  }

  const links = [
    `<link rel="canonical" href="${escAttr(page.canonical)}" />`,
    `<link rel="alternate" hreflang="en" href="${escAttr(page.en)}" />`,
    `<link rel="alternate" hreflang="ar" href="${escAttr(page.ar)}" />`,
    `<link rel="alternate" hreflang="x-default" href="${escAttr(page.en)}" />`,
  ].join("\n    ");
  html = html.replace(/\s*<link rel="(canonical|alternate)"[^>]*>/g, "");
  html = html.replace("</head>", `    ${links}\n  </head>`);

  return html;
}

function writeShell(relativeDir, html) {
  const dir = relativeDir ? path.join(dist, relativeDir) : dist;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
}

/**
 * Article shells carry their BlogPosting JSON-LD in the static HTML, so a
 * crawler that does not run JavaScript still reads the article entity. The
 * client-side SeoHead reuses the same script tag and replaces it with the full
 * graph once the app boots, so nothing is duplicated.
 */
function withArticleJsonLd(html, article, locale, canonical, authorName) {
  const payload = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    url: canonical,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    inLanguage: locale,
    author: { "@type": "Person", name: authorName, url: `${site}/en/about/` },
    publisher: { "@type": "Person", name: authorName, url: `${site}/en/about/` },
    keywords: article.tags.join(", "),
  };
  const script = `<script type="application/ld+json" data-seo-jsonld="portfolio">${JSON.stringify(
    payload,
  ).replace(/</g, "\\u003c")}</script>`;
  return html.replace("</head>", `    ${script}\n  </head>`);
}

const urlFor = (locale, segments) => `${site}/${locale}/${segments}${segments ? "/" : ""}`;

function pageFor(bundles, locale, route, segments, overrides = {}) {
  const bundle = bundles[locale];
  const enBundle = bundles.en;
  const meta = route
    ? bundle.seo[route.key]
    : { title: overrides.title, description: overrides.description, ogType: overrides.ogType };
  const previewMeta = route
    ? enBundle.seo[route.key]
    : { title: overrides.previewTitle, description: overrides.previewDescription };

  return {
    locale,
    title: overrides.title ?? meta.title,
    description: overrides.description ?? meta.description,
    ogType: overrides.ogType ?? meta.ogType,
    previewTitle: overrides.previewTitle ?? previewMeta.title,
    previewDescription: overrides.previewDescription ?? previewMeta.description,
    siteName: enBundle.profile.name,
    canonical: urlFor(locale, segments),
    en: urlFor("en", segments),
    ar: urlFor("ar", segments),
    ogImage: `${site}/og/og-en.png`,
    noindex: Boolean(overrides.noindex),
  };
}

const bundles = await loadContent();
const shellHtml = fs.readFileSync(path.join(dist, "index.html"), "utf8");

// 1. Localized route shells.
let shellCount = 0;
for (const locale of LOCALES) {
  for (const route of STATIC_ROUTES) {
    const page = pageFor(bundles, locale, route, route.segment);
    writeShell(path.join(locale, route.segment), renderShell(shellHtml, page));
    shellCount += 1;
  }

  for (const caseStudy of bundles[locale].caseStudies.filter((c) => c.status === "published")) {
    const segments = `projects/${caseStudy.slug}`;
    const enCase = bundles.en.caseStudies.find((c) => c.slug === caseStudy.slug) ?? caseStudy;
    const page = pageFor(bundles, locale, null, segments, {
      title: `${caseStudy.title} — ${bundles[locale].profile.name}`,
      description: caseStudy.shortSummary,
      ogType: "article",
      previewTitle: `${enCase.title} — ${bundles.en.profile.name}`,
      previewDescription: enCase.shortSummary,
    });
    writeShell(path.join(locale, segments), renderShell(shellHtml, page));
    shellCount += 1;
  }

  for (const article of bundles[locale].articles.filter((a) => a.status === "published")) {
    const segments = `articles/${article.slug}`;
    const enArticle = bundles.en.articles.find((a) => a.slug === article.slug) ?? article;
    const page = pageFor(bundles, locale, null, segments, {
      title: article.seoTitle,
      description: article.description,
      ogType: "article",
      previewTitle: enArticle.seoTitle,
      previewDescription: enArticle.description,
    });
    writeShell(
      path.join(locale, segments),
      withArticleJsonLd(renderShell(shellHtml, page), article, locale, page.canonical, bundles[locale].profile.name),
    );
    shellCount += 1;
  }
}

// 2. Root shell: the app redirects "/" into a locale, so the static head is the
// English home page with the localized alternates.
writeShell("", renderShell(shellHtml, pageFor(bundles, "en", STATIC_ROUTES[0], "")));

// 3. GitHub Pages has no rewrite rules: 404.html is the SPA fallback.
const notFound = pageFor(bundles, "en", null, "", {
  title: bundles.en.seo.notFound.title,
  description: bundles.en.seo.notFound.description,
  ogType: "website",
  previewTitle: bundles.en.seo.notFound.title,
  previewDescription: bundles.en.seo.notFound.description,
  noindex: true,
});
fs.writeFileSync(path.join(dist, "404.html"), renderShell(shellHtml, notFound));

// 4. Unprefixed entries the app redirects into a locale: canonical points at
// the English page so they never compete with it.
for (const route of STATIC_ROUTES.filter((r) => r.segment)) {
  const page = pageFor(bundles, "en", route, route.segment);
  writeShell(route.segment, renderShell(shellHtml, page));
}

// 5. Sitemap: every localized route plus every published case study.
const sitemapEntries = [];
const pushEntry = (en, ar, changefreq, priority) => {
  for (const loc of [en, ar]) {
    sitemapEntries.push(`  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${en}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${ar}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}" />
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`);
  }
};

for (const route of STATIC_ROUTES) {
  pushEntry(
    urlFor("en", route.segment),
    urlFor("ar", route.segment),
    route.changefreq,
    route.priority,
  );
}
for (const caseStudy of bundles.en.caseStudies.filter((c) => c.status === "published")) {
  pushEntry(
    urlFor("en", `projects/${caseStudy.slug}`),
    urlFor("ar", `projects/${caseStudy.slug}`),
    "monthly",
    "0.7",
  );
}
for (const article of bundles.en.articles.filter((a) => a.status === "published")) {
  pushEntry(
    urlFor("en", `articles/${article.slug}`),
    urlFor("ar", `articles/${article.slug}`),
    "monthly",
    "0.7",
  );
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${sitemapEntries.join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap);
fs.writeFileSync(
  path.join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site}/sitemap.xml\n`,
);

console.log(
  `postbuild: ${shellCount + 1} localized shells + 404 + ${STATIC_ROUTES.length - 1} redirect shells, ` +
    `${sitemapEntries.length} sitemap URLs, robots.txt (base "${base || "/"}", site "${site}")`,
);
