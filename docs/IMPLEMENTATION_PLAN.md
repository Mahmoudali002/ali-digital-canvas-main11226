# Phased Implementation Plan — Portfolio 2027 Transformation

**Precondition:** This plan is prepared during the audit phase and will **not** be executed until Mahmoud Ali approves the audit report, provides content verification decisions ([CONTENT_VERIFICATION_REQUIRED.md](CONTENT_VERIFICATION_REQUIRED.md)), and selects a target hosting option ([HOSTING_COMPARISON.md](HOSTING_COMPARISON.md)).

Every phase executes on a dedicated Git branch off `main` (preserved baseline tag: `pre-audit-baseline`), with automated verification gates (`npm ci`, `typecheck`, `lint`, `build`) before merging.

---

## Phase 0 — Governance, Content Sign-Off & Decisions (Owner Input Gate)
**Goal:** Resolve all factual, visual, and hosting ambiguities before touching production code.

- [ ] Review and complete [CONTENT_VERIFICATION_REQUIRED.md](CONTENT_VERIFICATION_REQUIRED.md).
- [ ] Confirm primary portrait (`./mahmoud-about.jpg`), alternate portrait (`404d7c76-...png`), and attribution of `e0fb95c5-...png`.
- [ ] Supply real project screenshots, direct GitHub/live/Behance URLs, verified certification proof links, and local CV PDF.
- [ ] Confirm hosting selection (recommended: **Cloudflare Pages** or **Vercel**) and target custom domain.
- [ ] Confirm Phase 1–5 scope and whether Arabic (`ar`) content launches in V1 or immediately after EN V1.

---

## Phase 1 — Decoupling, Cleanup & Security Hardening (`chore/decouple-lovable`)
**Goal:** Achieve a clean, independent, deterministic, zero-Lovable baseline that passes `npm ci`, `tsc --strict`, `eslint`, and `vite build`.

1. **Remove Lovable Dependencies & Scripts:**
   - Follow [LOVABLE_REMOVAL_PLAN.md](LOVABLE_REMOVAL_PLAN.md) completely:
     - Remove `lovable-tagger` from `package.json` and `vite.config.ts`.
     - Remove `https://cdn.gpteng.co/gptengineer.js` and `lovable.dev` OG/Twitter images from `index.html`.
     - Delete `bun.lockb`, stale `package-lock.json`, and `src/assets/mahmoud-about.jpg.asset.json`.
     - Rewrite `README.md` with accurate engineering setup docs.
2. **Fix Profile Image & Preserve Local Assets:**
   - Move verified `./mahmoud-about.jpg` into `src/assets/images/portrait/mahmoud-about.jpg` (+ WebP derivative) and wire static Vite import.
   - Migrate unique assets from `public/lovable-uploads/` to `src/assets/images/` (preserving `404d7c76-...png` and `e0fb95c5-...png`), delete duplicate `b492fd2f-...png`, unused `public/placeholder.svg`, and empty `public/lovable-uploads/`.
   - Remove irrelevant `.idx/dev.nix` (Svelte/Vue template) and unused `src/App.css` and `src/components/portfolio/AmbientGlow.tsx`.
3. **Prune Dead Boilerplate & Fix CVEs:**
   - Remove the ~38 unused npm packages and ~45 unused `src/components/ui/` files (keeping `dialog`, `sonner`, `button`, `input`, `textarea`, `label`, `badge`, `react-hook-form`, `zod`, `@hookform/resolvers`).
   - Remove unused `@tanstack/react-query`, `next-themes`, and duplicate Radix `Toaster` from `App.tsx`.
   - Upgrade vulnerable dependencies (`react-router-dom`, `vite`, `eslint`, `postcss`, etc.) and generate a fresh `package-lock.json` via `npm install`.
4. **Harden TypeScript & ESLint:**
   - Enable `"strict": true`, `"noUnusedLocals": true`, `"noUnusedParameters": true` in `tsconfig.app.json`.
   - Fix all 5 ESLint errors (`Reveal.tsx` `any` casts, `tailwind.config.ts` ESM import for `tailwindcss-animate`, removed unused shadcn errors).
   - Add `typecheck` script to `package.json` and create `.github/workflows/ci.yml` (`npm ci`, `typecheck`, `lint`, `build`).

**Phase 1 Exit Gate:** Zero Lovable references in repo; `npm ci` passes; `0` TS strict errors; `0` ESLint errors; `0` critical/high npm vulnerabilities; portrait renders cleanly offline in `vite preview`.

---

## Phase 2 — Content Integrity, Architecture & Multi-Page Core (`feat/architecture-and-content`)
**Goal:** Replace unverified/fabricated content with verified modular data and establish the Portfolio 2027 routing & i18n foundation.

1. **Remove Fabricated / Unverified Content:**
   - Remove `OpenSource.tsx` fake stars/forks and synthetic `Math.sin()` contribution heatmap (rebuild only if verified GitHub repos are supplied).
   - Remove anonymous `TESTIMONIALS` (feature-flagged off until real attributed quotes with consent exist).
   - Remove duplicate `STATS` block (`Stats.tsx` and Hero stats repetition); keep only owner-verified metrics if desired.
   - Remove duplicate `Content Strategist Agent`, near-duplicate `Proposal Generator`, all `demo: "#"` placeholders, and all 25 Unsplash URLs.
2. **Implement Modular CMS-Ready Content Layer:**
   - Create `src/config/site.ts`, `src/config/env.ts`, `src/content/schemas.ts` (Zod validation), `src/content/repository.ts`, and `src/content/en/*`.
   - Add build-time schema validation test so malformed URLs (`"#"`, generic profiles masquerading as repos) or missing image `alt` text fail CI.
3. **Implement Multi-Page Routing & Case Study Template:**
   - Add lazy-loaded routes: `/`, `/projects`, `/projects/:slug`, `/creative`, `/about`, `/contact`, `*`.
   - Build reusable `ProjectDetailPage` case-study layout (Problem, Solution, Architecture, Stack, Outcomes, Media Gallery, Verified Links).
   - Host verified CV PDF locally in `public/downloads/` and remove triple-repeated Resume buttons.
4. **Prepare i18n & RTL/LTR Foundation:**
   - Add `LocaleProvider` (`en` / `ar`, `dir="ltr"` / `dir="rtl"`), `src/i18n/en.ts`, scaffold `src/i18n/ar.ts`, and convert all component spacing/alignment classes to CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`).

**Phase 2 Exit Gate:** 100% of published projects, credentials, and media are owner-verified; zero Unsplash stock placeholders; working case-study pages; clean RTL layout toggle verified in browser.

---

## Phase 3 — Contact Backend Upgrade & Functional/A11y Fixes (`feat/contact-and-a11y`)
**Goal:** Deliver a real server-backed contact workflow and bring every component up to WCAG 2.2 AA accessibility and modern performance standards.

1. **Server-Backed Contact Form:**
   - Build `ContactForm.tsx` with `react-hook-form` + `zod` validation, service selector, accessible error messages, loading/success/error states (`sonner` toast + inline confirmation), honeypot field, and Cloudflare Turnstile integration.
   - Implement `src/services/contact.ts` adapter and portable serverless handler (`functions/api/contact.ts` or `api/contact.ts`) backed by Resend (or chosen email provider) with server-side Zod validation and rate limiting.
2. **Accessibility & Functional Remediation:**
   - `Navbar.tsx`: Add skip-to-content link, `aria-expanded`, `aria-controls`, Escape/click-outside dismissal, active route indicator, mobile `"Hire Me"` CTA, and `scroll-mt-24` on anchored sections.
   - `Videos.tsx`: Replace custom modal div with accessible Radix `Dialog` (focus trap, Escape key, scroll lock), use `youtube-nocookie.com`, strip `?si=` tracking params, and render Shorts in proper vertical aspect ratio (9:16).
   - `Workflow.tsx`: Fix invalid `<ol><div><li>` DOM hierarchy.
   - `Footer.tsx`: Do not apply `target="_blank"` to `mailto:` / `tel:` links.
   - `App.tsx`: Add React `ErrorBoundary` with graceful recovery UI.
3. **Motion & Performance Overhaul:**
   - Add global `@media (prefers-reduced-motion: reduce)` CSS rules and a `usePrefersReducedMotion()` hook consumed by `Particles`, `Reveal`, `CountUp`, and `AICore`.
   - Pause `<Particles>` when offscreen (`IntersectionObserver`) or tab hidden (`visibilitychange`), fix resize recalculation, or replace with ultra-lightweight GPU-friendly SVG/CSS ambient layer.
   - Fix `CountUp.tsx` `cancelAnimationFrame` unmount cleanup; fix `AICore.tsx` responsive orbit radius (`%` instead of hardcoded `140px`).
   - Stop wrapping above-the-fold Hero `<h1>` in `opacity: 0` `Reveal` so LCP is instantaneous.
   - Optimize `@fontsource` imports to Latin `.woff2` only (drop unused weight `300`, `.woff`, Vietnamese/Latin-Ext subsets).

**Phase 3 Exit Gate:** Contact form submits end-to-end in staging; zero Lighthouse Accessibility warnings; reduced-motion mode verified; initial JS gzipped `< 45 kB`.

---

## Phase 4 — Visual Polish, SEO, Arabic Content & Launch Readiness (`feat/polish-seo-ar`)
**Goal:** Finalize Portfolio 2027 visual identity, SEO assets, bilingual Arabic polish, and security headers before deployment.

1. **Brand & SEO Assets:**
   - Create custom `favicon.svg`, `favicon-32x32.png`, `apple-touch-icon.png`, `site.webmanifest`, and custom `1200×630` Open Graph / Twitter images (`/og/og-en.png`, `/og/og-ar.png`).
   - Add per-route document `<title>`, `<meta name="description">`, canonical `<link>`, Open Graph tags, JSON-LD (`Person`, `WebSite`, `CreativeWork`), and build-time `sitemap.xml` + updated `robots.txt`.
2. **Arabic (`ar`) Content & RTL QA:**
   - Populate `src/content/ar/*` and `src/i18n/ar.ts` with natural Arabic engineering copy + self-hosted Arabic WOFF2 font.
   - Visually QA every route in both `LTR (en)` and `RTL (ar)` across mobile (`375px`), tablet (`768px`), and desktop (`1440px`).
3. **Security Headers & Deployment Config:**
   - Add SPA fallback rewrite + strict HTTP security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) tailored to the approved hosting provider.
4. **Final Verification Suite:**
   - Run full Lighthouse audit (target: Performance ≥ 95, Accessibility = 100, Best Practices = 100, SEO = 100).
   - Run automated link checker and Playwright/browser smoke verification across all routes and contact form states.

**Phase 4 Exit Gate:** Ready for user-approved production deployment to the selected host.
