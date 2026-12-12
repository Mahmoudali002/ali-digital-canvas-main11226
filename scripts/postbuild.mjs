import fs from "node:fs";
import path from "node:path";

const dist = path.join(process.cwd(), "dist");
const base = (process.env.VITE_BASE || "/").replace(/\/+$/, "");
const site = (process.env.SITE_URL || "").trim().replace(/\/+$/, "");

// 1. GitHub Pages has no rewrite rules: serve the app from 404.html so deep links work.
fs.copyFileSync(path.join(dist, "index.html"), path.join(dist, "404.html"));

// 2. Absolute social-preview image URLs (WhatsApp, Facebook and others need them).
if (site) {
  for (const file of ["index.html", "404.html"]) {
    const p = path.join(dist, file);
    fs.writeFileSync(p, fs.readFileSync(p, "utf8").replace(/content="\/og\//g, `content="${site}/og/`));
  }
}

// 3. Web app manifest paths under the base path.
const manifestPath = path.join(dist, "site.webmanifest");
if (fs.existsSync(manifestPath) && base) {
  const m = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  m.start_url = `${base}/en/`;
  m.icons = (m.icons || []).map((i) => ({ ...i, src: `${base}${i.src}` }));
  fs.writeFileSync(manifestPath, JSON.stringify(m, null, 2));
}

// 4. Static route shells. GitHub Pages answers a directory request with that
// directory's index.html, so every localized route needs its own copy of the
// app shell; without them those URLs return 404 to crawlers and link previews.
const ROUTES = ["", "projects", "creative", "about", "contact"];
const LOCALES = ["en", "ar"];
for (const locale of LOCALES) {
  for (const route of ROUTES) {
    const dir = path.join(dist, locale, route);
    fs.mkdirSync(dir, { recursive: true });
    fs.copyFileSync(path.join(dist, "index.html"), path.join(dir, "index.html"));
  }
}

// 5. Sitemap from the deployed URL, with hreflang alternates.
if (site) {
  const entries = [];
  for (const route of ROUTES) {
    for (const locale of LOCALES) {
      const other = locale === "en" ? "ar" : "en";
      const url = (l) => `${site}/${l}/${route ? route + "/" : ""}`;
      entries.push(`  <url>
    <loc>${url(locale)}</loc>
    <xhtml:link rel="alternate" hreflang="${locale}" href="${url(locale)}" />
    <xhtml:link rel="alternate" hreflang="${other}" href="${url(other)}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${url("en")}" />
    <changefreq>weekly</changefreq>
    <priority>${route ? "0.9" : "1.0"}</priority>
  </url>`);
    }
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${entries.join("\n")}
</urlset>
`;
  fs.writeFileSync(path.join(dist, "sitemap.xml"), xml);
}

console.log(`postbuild: 404.html, ${LOCALES.length * ROUTES.length} route shells${site ? ", sitemap" : ""} (base "${base || "/"}")`);
