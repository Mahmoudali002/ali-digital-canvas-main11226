# Target Technical Architecture — Mahmoud Ali Portfolio 2027

**Baseline Stack Retained:** React 18 + TypeScript (Strict) + Vite 5 + Tailwind CSS 3 + React Router 6 + Minimal Radix UI / shadcn Primitives + Lucide React  
**Design Goal:** Transform the existing single-page Lovable export into a fast, accessible, hosting-independent, bilingual-ready (EN/AR + LTR/RTL), CMS-ready portfolio platform — without an unnecessary framework rewrite.

---

## 1. Framework Decision: Why Retain React + TypeScript + Vite

**Decision:** **Retain React 18 + TypeScript + Vite 5 + Tailwind CSS 3.** Do NOT migrate to Next.js, Remix, or Astro at this stage.

### Technical Justification
1. **Zero Rewrite Overhead:** All 21 portfolio components, design tokens (`src/index.css`), Tailwind configuration (`tailwind.config.ts`), and font setup already work cleanly in Vite (`8.41s` production build). Rewriting to another framework adds migration risk without solving the actual blockers (Lovable removal, content verification, real assets, contact backend, and accessibility).
2. **Hosting Independence:** A Vite build emits pure static HTML/CSS/JS (`dist/`) that runs identically on Cloudflare Pages, Vercel, Netlify, Nginx, or Docker with zero SSR runtime lock-in.
3. **Lightweight Performance:** Once the 38+ unused dependencies, 45 unused UI components, and 2.59 MB of unreferenced PNGs are removed, plus route-level `React.lazy()` code splitting, the initial JS bundle can drop from `393 kB` (`122 kB` gzip) to `< 110 kB` (`< 38 kB` gzip).
4. **SEO Readiness Without Full SSR:** For a personal portfolio with ~6–15 static routes (Home, About, Projects, Case Studies, Creative, Contact), static pre-rendering (`vite-ssg` / build-time route prerender script) or clean per-route metadata (`react-helmet-async` + static `sitemap.xml` + JSON-LD `Person` / `CreativeWork` schema) satisfies search engines and social unfurlers without introducing a full SSR server.
5. **Re-evaluation Trigger:** Only reconsider Astro or Next.js in the future if Portfolio 2027 expands into a high-volume editorial blog/magazine (>100 SEO articles) or dynamic user-authenticated SaaS portal.

---

## 2. Target Repository & Modular Folder Architecture

```text
ali-digital-canvas-main1/
├── docs/                                # Engineering audit, architecture, verification docs
├── public/
│   ├── downloads/                       # Self-hosted CV PDFs (EN / AR)
│   ├── og/                              # Custom 1200x630 Open Graph / Twitter images
│   ├── favicon.svg
│   ├── favicon-32x32.png
│   ├── apple-touch-icon.png
│   ├── site.webmanifest
│   ├── robots.txt
│   └── sitemap.xml                      # Generated at build time from verified routes
├── functions/                           # Optional portable serverless endpoints (e.g., /api/contact)
│   └── api/
│       └── contact.ts                   # Thin adapter -> validates payload -> calls mail provider
├── src/
│   ├── main.tsx                         # App entry, scoped Latin/Arabic WOFF2 font imports
│   ├── App.tsx                          # ErrorBoundary, LocaleProvider, Router, Sonner
│   ├── index.css                        # Design tokens, logical CSS utilities, reduced-motion rules
│   ├── config/
│   │   ├── site.ts                      # Site URL, brand identity, navigation, feature flags
│   │   └── env.ts                       # Zod-validated import.meta.env schema (fail-fast)
│   ├── i18n/
│   │   ├── index.ts                     # Locale context, dir ('ltr'|'rtl'), lang ('en'|'ar'), t()
│   │   ├── en.ts                        # English UI chrome strings (nav, buttons, labels, form errors)
│   │   └── ar.ts                        # Arabic UI chrome strings (prepared for RTL rollout)
│   ├── content/                         # CMS-ready typed content layer (swappable for Sanity/MDX)
│   │   ├── schemas.ts                   # Zod schemas for Project, CaseStudy, Service, Video, Cert
│   │   ├── repository.ts                # ContentRepository interface + local static implementation
│   │   ├── en/
│   │   │   ├── profile.ts
│   │   │   ├── projects.ts              # Verified projects + rich case-study blocks
│   │   │   ├── creative.ts              # Verified Creative AI / Behance showcase
│   │   │   ├── services.ts
│   │   │   ├── media.ts                 # Verified YouTube videos & shorts
│   │   │   └── credentials.ts           # Verified certifications (with proof URLs)
│   │   └── ar/
│   │       └── ...                      # Mirror structure for Arabic content
│   ├── services/                        # Backend & external API abstractions
│   │   ├── contact.ts                   # ContactTransport interface (HTTP API / Formspree / Mock)
│   │   └── github.ts                    # Optional cached/build-time GitHub metadata fetcher
│   ├── assets/
│   │   └── images/
│   │       ├── portrait/                # Verified local portrait(s) in WebP + JPG
│   │       ├── projects/                # Real project screenshots grouped by <slug>/
│   │       └── creative/                # Original Creative AI artwork grouped by <slug>/
│   ├── components/
│   │   ├── layout/                      # SiteShell, Navbar, Footer, SkipLink, ErrorBoundary, SeoHead
│   │   ├── ui/                          # ONLY actively used accessible primitives (Dialog, Button, Input, Sonner)
│   │   ├── sections/                    # Home page sections (Hero, AboutPreview, FeaturedProjects, Services, Workflow, MediaPreview, ContactCTA)
│   │   ├── projects/                    # ProjectCard, CategoryFilter, CaseStudyHeader, CaseStudyBody, TechBadgeList
│   │   └── contact/                     # ContactForm (React Hook Form + Zod + Turnstile/honeypot)
│   ├── pages/
│   │   ├── HomePage.tsx                 # Focused high-impact landing page (curated, non-repetitive)
│   │   ├── ProjectsPage.tsx             # Full filterable engineering & AI portfolio (/projects)
│   │   ├── ProjectDetailPage.tsx        # Reusable Case Study page (/projects/:slug)
│   │   ├── CreativePage.tsx             # Dedicated Creative AI / Behance gallery (/creative)
│   │   ├── AboutPage.tsx                # Extended story, verified credentials, downloadable CV (/about)
│   │   ├── ContactPage.tsx              # Full inquiry form + availability + booking links (/contact)
│   │   └── NotFoundPage.tsx             # Accessible 404 route
│   └── lib/
│       ├── utils.ts                     # cn() utility
│       └── youtube.ts                   # Pure YouTube URL parser + aspect-ratio detection (16:9 vs 9:16)
└── vite.config.ts                       # Clean Vite config, manualChunks, optional image optimization
```

---

## 3. Multi-Page Routing & Information Architecture

Instead of cramming 13 sections (with duplicated Stats, duplicated Creative cards, and 19 dense cards) onto `/`, Portfolio 2027 introduces clean client-side routes using the already-installed `react-router-dom` with `React.lazy()` code splitting:

| Route | Purpose | Data Source |
| :--- | :--- | :--- |
| `/` | High-clarity landing page: Hero, Selected Verified Work (top 3–6), Services, Workflow, Media Highlights, Contact CTA | `contentRepository.getHomeData(locale)` |
| `/projects` | Full filterable portfolio (`All`, `AI Applications`, `AI Agents`, `Creative AI`) with URL-synced query filter (`?category=`) and transparent status badges (`Production`, `Open Source`, `Prototype`) | `contentRepository.getProjects(locale)` |
| `/projects/:slug` | Deep-dive reusable **Case Study** view (Problem, Context, Architecture, Tech Stack, Key Engineering Decisions, Media Gallery, Verified Outcomes, Live/Repo Links) | `contentRepository.getProjectBySlug(slug, locale)` |
| `/creative` | Dedicated Creative AI & Brand Systems gallery (replaces duplicate `Behance.tsx` block on home) with original artwork and per-project Behance URLs | `contentRepository.getCreativeWorks(locale)` |
| `/about` | Full bio, portrait, engineering philosophy, Tech Stack, verified Certifications (with proof links), and local CV download | `contentRepository.getProfile(locale)` |
| `/contact` | Structured server-backed project inquiry form, response SLA, availability badge, and verified social channels | `contactService` + `siteConfig` |
| `*` | Accessible 404 page with navigation back to `/` and `/projects` | Static |

---

## 4. Reusable Project Case-Study Schema (CMS-Ready)

Every project record will conform to a strict Zod-validated TypeScript interface (`src/content/schemas.ts`), guaranteeing broken links (`demo: "#"`), missing alt text, or duplicate slugs fail **at build/test time**:

```ts
export type ProjectStatus = "shipped" | "open-source" | "prototype" | "client-work";
export type ProjectCategory = "ai-applications" | "ai-agents" | "creative-ai";

export interface CaseStudy {
  slug: string;                     // Unique URL identifier, e.g. "captioncraft-ai"
  title: string;
  tagline: string;                  // 1-line card summary
  category: ProjectCategory;
  status: ProjectStatus;            // Honest transparency badge
  featured: boolean;
  year: string;                     // e.g. "2026"
  role: string;                     // e.g. "Sole Engineer" / "Lead AI Designer"
  client?: string;                  // Verified client name or "Independent"
  coverImage: {
    src: string;                    // Vite static import (no external stock URLs)
    alt: string;
    width: number;
    height: number;
  };
  stack: string[];                  // Verified technologies actually used
  links: {
    live?: string;                  // Valid https:// URL only (never "#")
    github?: string;                // Must point to specific repo, not profile root
    behance?: string;               // Must point to specific project gallery
    video?: string;                 // Verified YouTube demo URL
  };
  sections: {
    problem: string;
    solution: string;
    architecture?: string;          // System design / prompt pipeline / diagram
    challenges?: string[];
    outcomes?: string[];            // Only verifiable factual results
  };
  gallery?: Array<{
    src: string;
    alt: string;
    caption?: string;
  }>;
}
```

### CMS-Readiness Without Premature Admin UI
- All UI components consume data exclusively via `ContentRepository` (`src/content/repository.ts`), never importing raw JSON/arrays directly inside components.
- In Portfolio 2027 Phase 1–3, `LocalContentRepository` serves validated TypeScript modules (`src/content/en/*`, `src/content/ar/*`) with zero runtime latency and full Git version control.
- When a headless CMS (Sanity, Contentful, Directus, Strapi, or Notion) is desired later, only a single adapter class (`CmsContentRepository`) is implemented against the same Zod schemas — zero UI rewrites required.

---

## 5. English & Arabic Localization + RTL/LTR Architecture

To support bilingual English (`en`) and Arabic (`ar`) content cleanly from day one:

1. **Document Direction & Language Sync:**
   - `LocaleProvider` dynamically updates `<html lang="en" dir="ltr">` ↔ `<html lang="ar" dir="rtl">` on locale toggle and persists preference in URL prefix (`/ar/...` or `?lang=ar`) + `localStorage`.
2. **CSS Logical Properties Across All Components:**
   - Replace directional Tailwind classes (`ml-auto`, `mr-2`, `pl-4`, `pr-4`, `left-4`, `right-6`, `text-left`) with logical equivalents (`ms-auto`, `me-2`, `ps-4`, `pe-4`, `start-4`, `end-6`, `text-start`).
   - Mirror directional icons (`ArrowRight`, `ArrowLeft`, `ChevronLeft`, `ChevronRight`) using `rtl:rotate-180`.
3. **Bilingual Typography Pairing:**
   - **English (`dir="ltr"`):** Space Grotesk (headings) + DM Sans (body) — Latin WOFF2 subsets only.
   - **Arabic (`dir="rtl"`):** Self-hosted variable WOFF2 Arabic typeface (e.g., **IBM Plex Sans Arabic** or **Cairo** for headings + **IBM Plex Sans Arabic** for body), conditionally loaded via CSS `[dir="rtl"]` font-family tokens so English visitors pay zero Arabic font download cost.
4. **Content Separation:**
   - UI chrome strings live in `src/i18n/en.ts` and `src/i18n/ar.ts`.
   - Portfolio domain content lives in `src/content/en/` and `src/content/ar/` with identical slugs so switching language on `/projects/my-project` preserves the exact page context.

---

## 6. Centralized Configuration & Backend Service Abstraction

### Configuration (`src/config/site.ts` & `src/config/env.ts`)
- Centralize canonical domain (`VITE_SITE_URL`), contact API endpoint (`VITE_CONTACT_API_URL`, default `/api/contact`), Turnstile site key (`VITE_TURNSTILE_SITE_KEY`), optional privacy-first analytics ID (`VITE_ANALYTICS_ID`), and feature flags (`enableArabic`, `enableOpenSource`, `enableTestimonials`) so unverified sections remain cleanly disabled until owner data is ready.

### Server-Backed Contact Service Abstraction (`src/services/contact.ts`)
- **Frontend Contract:**
  ```ts
  export interface ContactPayload {
    name: string;
    email: string;
    service: string;
    budget?: string;
    message: string;
    turnstileToken?: string;
    honeypot?: string;      // Must be empty
    locale: "en" | "ar";
  }
  ```
- **Portable Backend Endpoint (`POST /api/contact`):**
  1. Validates JSON body with shared Zod schema.
  2. Rejects requests with populated honeypot field (`200 OK` silent drop to avoid tipping off bots).
  3. Verifies Cloudflare Turnstile token (if configured) and applies IP-based rate limiting.
  4. Delivers formatted inquiry email via **Resend API** (or SMTP/Brevo via environment variable) with `Reply-To` set to the sender's email.
  5. Returns structured `{ ok: true, id }` or `{ ok: false, error, fieldErrors }`.
- **Hosting Portability:** Identical business logic deploys as a Cloudflare Pages Function (`functions/api/contact.ts`), Vercel Serverless Function (`api/contact.ts`), Netlify Function, or Express route inside a Docker container.

---

## 7. Performance, Accessibility & Security Targets

| Dimension | Baseline (Current) | Portfolio 2027 Target | Key Mechanism |
| :--- | :--- | :--- | :--- |
| **JS Bundle (Initial)** | `393.28 kB` (`122.19 kB` gzip) | `< 110 kB` (`< 38 kB` gzip) | Remove unused packages (`@tanstack/react-query`, `recharts`, unused Radix/shadcn) + route `React.lazy()` |
| **Production `dist/` Media Bloat** | `2.59 MB` unreferenced PNGs | `0 B` unused assets; WebP/AVIF `< 150 KB`/img | Delete unused `lovable-uploads/`, compress real images, explicit `width`/`height` |
| **Font Payload** | 32 files (`378.8 KB`, `.woff`+`.woff2`, Vietnamese) | 4–6 `.woff2` Latin files (`< 90 KB`) + lazy AR | Import Latin `.woff2` only; drop unused weight 300 |
| **Motion Accessibility** | Zero `prefers-reduced-motion` | 100% WCAG 2.2 AA compliance | Global CSS `@media (prefers-reduced-motion: reduce)` + JS hook in `Particles`, `Reveal`, `CountUp` |
| **Keyboard & Screen Readers** | Inaccessible video modal, broken `<ol><div><li>`, missing `aria-expanded` | Full keyboard navigation, Radix `Dialog`, skip link, valid landmarks | Replace custom modal with Radix `Dialog`, fix `Workflow` list, add focus rings & ARIA states |
| **Security & Privacy** | External `gptengineer.js` script, 26 lockfile CVEs | Zero third-party unknown scripts, 0 high/critical CVEs, strict CSP/HSTS headers | Remove `gptengineer.js`, regenerate clean `package-lock.json`, deploy `_headers` / Nginx security headers |
| **Type Safety & Linting** | `strict: false`, 5 ESLint errors | `strict: true`, 0 TS errors, 0 ESLint errors | Enable `strict: true`, fix `Reveal.tsx`, prune unused shadcn files, add CI workflow |
