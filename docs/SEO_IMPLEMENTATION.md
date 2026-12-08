# Phase 3 SEO, Social Sharing & Structured Data Implementation

**Document Version:** 1.0  
**Date:** 2026-12-08  
**Branch:** `feat/phase3-visual-experience`

---

## 1. Brand Icons, Favicons & Web App Manifest

Custom Deep Navy (`#060D1A` / `#0B1528`), Electric Blue (`#3B82F6`), Cyan (`#06B6D4`), and White (`#F8FAFC`) brand assets were generated reproducibly (`scripts/generate-brand-assets.ps1` + `scripts/build-ico.py`) and verified visually:

| Asset Path | Dimensions / Format | Byte Size | Purpose |
| :--- | :--- | :---: | :--- |
| `public/favicon.svg` | Scalable SVG | `870 B` | Crisp vector browser favicon |
| `public/favicon.ico` | Multi-size ICO (`16`, `32`, `48`) | `6,311 B` | Legacy & universal favicon fallback |
| `public/favicon-16x16.png` | `16×16` PNG | Verified | Standard small browser tab icon |
| `public/favicon-32x32.png` | `32×32` PNG | Verified | Standard retina browser tab icon |
| `public/apple-touch-icon.png` | `180×180` PNG | `8,369 B` | iOS / iPadOS Home Screen icon |
| `public/icon-192.png` | `192×192` PNG | Verified | Web App Manifest standard icon |
| `public/icon-512.png` | `512×512` PNG | Verified | Web App Manifest maskable/splash icon |
| `public/site.webmanifest` | JSON Web App Manifest | `626 B` | Standalone metadata & Deep Navy theme color |

---

## 2. Localized Open Graph & Twitter Sharing Cards

Two distinct `1200×630` Open Graph PNG images were generated and visually verified (including native Windows GDI+ RTL Arabic ligature shaping for `og-ar.png`):

| Card Asset | Locale | Layout | Byte Size | Visual Contents |
| :--- | :---: | :---: | :---: | :--- |
| `public/og/og-en.png` | `en` (`en_US`) | LTR (portrait right) | `488,115 B` | `MA` badge, `FOUNDER & CEO, MOBILE MAGIC`, `Mahmoud Ali`, roles, executive tagline, Cairo footer, verified portrait |
| `public/og/og-ar.png` | `ar` (`ar_EG`) | RTL mirrored (portrait left) | `485,858 B` | Native RTL Arabic positioning, `محمود علي`, `المؤسس والرئيس التنفيذي لـ Mobile Magic`, verified portrait |

- `index.html` provides static default English Open Graph (`og:*`) and Twitter (`twitter:card="summary_large_image"`) tags pointing to `/og/og-en.png` so crawlers without JS execution receive clean metadata.
- `SeoHead` (`src/components/layout/SeoHead.tsx`) dynamically synchronizes `document.title`, `meta[name="description"]`, `og:title`, `og:description`, `og:type`, `og:url`, `og:site_name`, `og:locale`, `og:locale:alternate`, `og:image` (`/og/og-en.png` vs `/og/og-ar.png`), `og:image:width` (`1200`), `og:image:height` (`630`), `og:image:alt`, `twitter:*`, `<link rel="canonical">`, and `<link rel="alternate" hreflang="en|ar|x-default">` on every route change.

---

## 3. Schema.org JSON-LD Structured Data

`SeoHead` injects a single clean `<script type="application/ld+json" data-seo-jsonld="portfolio">` `@graph` per route:

1. **`Person` (`/#person`):**
   - Verified name (`Mahmoud Ali` / `محمود علي`), executive `jobTitle`, `worksFor` (`Mobile Magic`), `address` (`Cairo, EG`), `email`, verified local portrait `image`, and `sameAs` official profiles (GitHub, LinkedIn, YouTube, Behance, Instagram).
   - **Zero invented claims:** Contains no fabricated `award`, `aggregateRating`, or unverified credentials.
2. **`WebSite` (`/#website`):**
   - Localized `url` (`/{locale}/`), `inLanguage` (`en` or `ar`), `description`, and author reference to `/#person`.
3. **`CreativeWork` (Published Case Studies Only):**
   - Conditionally added on `ProjectDetailPage` ONLY when `caseStudy.status === "published"`. Draft case studies (`mobile-magic`) emit zero public `CreativeWork` JSON-LD.

---

## 4. Crawlability: `robots.txt` & `sitemap.xml`

- **`public/robots.txt`:** Allows public indexing (`Allow: /`), disallows API routes (`Disallow: /api/`), and references `/sitemap.xml`.
- **`public/sitemap.xml` + `scripts/generate-sitemap.mjs`:** Lists all 10 canonical bilingual public routes (`/en/`, `/ar/`, `/en/projects`, `/ar/projects`, `/en/creative`, `/ar/creative`, `/en/about`, `/ar/about`, `/en/contact`, `/ar/contact`) with full `xhtml:link` `hreflang` cross-references. Strictly excludes draft slugs (`mobile-magic`).
- **Pre-Launch Domain Note:** Because hosting and custom domain selection remain intentionally open until Phase 4, `public/sitemap.xml` currently uses the standard `https://example.com` placeholder origin. Before Phase 4 deployment, run `SITE_URL=https://<your-domain> node scripts/generate-sitemap.mjs` and update the `Sitemap:` line in `public/robots.txt`.
