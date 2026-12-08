# Phase 2 Architecture Overview — Mahmoud Ali Portfolio 2027

**Branch:** `feat/phase2-architecture-i18n`  
**Stack Retained:** React 18.3 + TypeScript 5.9 (`strict: true`) + Vite 5.4 + Tailwind CSS 3.4 + React Router 7.18.7 (Declarative Mode)  
**Scope:** Modular bilingual (`en`/`ar`), RTL/LTR-native, multi-page, CMS-ready portfolio platform without framework migration, database, paid CMS, or admin dashboard.

---

## 1. High-Level Architectural Layers

```text
src/
├── App.tsx                       # ErrorBoundary -> ContentProvider -> Sonner -> BrowserRouter -> AppRoutes
├── main.tsx                      # Entry + scoped Latin (Space Grotesk, DM Sans) & Arabic (IBM Plex Sans Arabic) fonts
├── i18n/                         # Internationalization & RTL/LTR Engine
│   ├── types.ts                  # Locale ("en"|"ar"), Direction ("ltr"|"rtl"), TranslationDictionary
│   ├── utils.ts                  # Detection, localStorage persistence, path localization & locale swap
│   ├── en.ts / ar.ts             # Centralized UI chrome strings (zero hardcoded UI text in components)
│   ├── context.ts                # LocaleContext
│   ├── use-locale.ts             # useLocale() hook
│   └── LocaleContext.tsx         # LocaleProvider syncing <html lang dir> and URL locale switches
├── content/                      # CMS-Ready Content Layer & Publication Workflow
│   ├── types.ts                  # Strict domain interfaces + PublicationStatus enum
│   ├── validators.ts             # Zero-dependency runtime schema & publication-gate validators
│   ├── repository.ts             # ContentRepository interface + LocalContentRepository implementation
│   ├── default-repository.ts     # Default repository bound to local EN/AR bundles
│   ├── context.ts / use-content.ts / ContentProvider.tsx
│   ├── en/                       # English structured content (profile, projects, case-studies, collections)
│   └── ar/                       # Arabic structured content (mirroring EN slugs & publication states)
├── components/
│   ├── ErrorBoundary.tsx         # Top-level crash recovery boundary
│   ├── layout/                   # SiteNavbar, SiteFooter, SiteLayout, LocaleLayout, LocaleRedirect, SeoHead, icons
│   ├── projects/                 # ProjectCard, CaseStudyView
│   ├── media/                    # VideoGallery (Radix Dialog + youtube-nocookie.com + 9:16 Shorts support)
│   ├── portfolio/                # Preserved reusable primitives (Reveal, SectionHeader, AICore, Particles, CountUp)
│   └── ui/                       # Minimal accessible primitives (dialog.tsx, sonner.tsx)
├── pages/
│   ├── HomePage.tsx              # /:locale/
│   ├── ProjectsPage.tsx          # /:locale/projects
│   ├── ProjectDetailPage.tsx     # /:locale/projects/:slug
│   ├── CreativePage.tsx          # /:locale/creative
│   ├── AboutPage.tsx             # /:locale/about
│   ├── ContactPage.tsx           # /:locale/contact
│   └── NotFound.tsx              # Localized 404 fallback
└── lib/
    ├── youtube.ts                # Pure YouTube ID & Shorts detector
    ├── portfolio-data.ts         # Preserved compatibility facade
    └── utils.ts                  # cn() helper
```

---

## 2. Core Architectural Principles

1. **Zero UI Coupling to Storage:** Every page and reusable component reads data strictly through `useContentRepository()` (`ContentRepository` interface). Swapping `LocalContentRepository` for a headless CMS adapter (Sanity, Directus, Strapi, or static MDX/JSON API) requires implementing one interface class with zero UI component changes.
2. **Strict Separation of UI Chrome vs. Domain Content:** Reusable UI labels live in `src/i18n/{en,ar}.ts`; portfolio domain data lives in `src/content/{en,ar}/`. No reusable layout, navigation, card, or case-study component hardcodes English or Arabic text.
3. **Publication-State Safety Boundary:** `ContentRepository` enforces `status === "published"` on every public list and detail query. Draft, prototype, concept, and archived records (including the `mobile-magic` draft case study) are never exposed on public routes.
4. **Native RTL/LTR Layout Engineering:** Layout spacing, positioning, alignment, and directional icons rely on CSS logical properties (`ms-*`, `me-*`, `start-*`, `end-*`, `text-start`, `rtl:rotate-180`, `rtl:-scale-x-100`) and dedicated `[dir="rtl"]` Arabic typography rules in `src/index.css`.
5. **Hosting Independence:** Emits pure static assets (`dist/`) with Declarative Mode client routing and zero server-side framework runtime requirements.
