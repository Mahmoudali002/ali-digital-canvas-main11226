import fs from "node:fs";
import path from "node:path";

if (!process.env.SITE_URL) {
  console.log("SITE_URL not set: leaving public/sitemap.xml and public/robots.txt unchanged.");
  process.exit(0);
}
const rawOrigin = process.env.SITE_URL.trim().replace(/\/+$/, "");
const publicRoutes = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/projects", changefreq: "weekly", priority: "0.9" },
  { path: "/creative", changefreq: "weekly", priority: "0.8" },
  { path: "/about", changefreq: "monthly", priority: "0.8" },
  { path: "/services", changefreq: "monthly", priority: "0.9" },
  { path: "/contact", changefreq: "monthly", priority: "0.8" },
];

const entries = [];
for (const route of publicRoutes) {
  const suffix = route.path === "/" ? "/" : route.path;
  const enUrl = `${rawOrigin}/en${suffix}`;
  const arUrl = `${rawOrigin}/ar${suffix}`;

  for (const loc of [enUrl, arUrl]) {
    entries.push(
      [
        "  <url>",
        `    <loc>${loc}</loc>`,
        `    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />`,
        `    <xhtml:link rel="alternate" hreflang="ar" href="${arUrl}" />`,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${enUrl}" />`,
        `    <changefreq>${route.changefreq}</changefreq>`,
        `    <priority>${route.priority}</priority>`,
        "  </url>",
      ].join("\n"),
    );
  }
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  "<!--",
  "  Bilingual public route sitemap for Mahmoud Ali Portfolio 2027.",
  "  Hosting provider and production domain remain intentionally open until Phase 4.",
  "  Before deployment, set SITE_URL and run: node scripts/generate-sitemap.mjs",
  "  Draft/unpublished routes (including /projects/mobile-magic) are strictly excluded.",
  "-->",
  "<urlset",
  '  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
  '  xmlns:xhtml="http://www.w3.org/1999/xhtml"',
  ">",
  ...entries,
  "</urlset>",
  "",
].join("\n");

const target = path.join(process.cwd(), "public", "sitemap.xml");
fs.writeFileSync(target, xml, "utf8");
console.log(`Generated ${target} for origin ${rawOrigin}`);

fs.writeFileSync(
  path.join(process.cwd(), "public", "robots.txt"),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${rawOrigin}/sitemap.xml\n`,
  "utf8",
);
