# Repository-Specific Engineering Audit — Mahmoud Ali Portfolio 2027

**Audit Date:** 2026-12-08  
**Repository Path:** `c:\Users\Mahmoud\Desktop\new port\ali-digital-canvas-main1`  
**Baseline Git Commit:** `b91bc87` (branch `main`, annotated tag `pre-audit-baseline`)  
**Pre-Audit Backup Archive:** `backups/ali-digital-canvas-pre-audit-backup-2026-12-08.zip` (104 pristine original files, lossless ZIP; excluded from Git via `.git/info/exclude` without modifying `.gitignore`)  
**Audit Scope:** Full static code inspection, dependency/build/lint/typecheck verification, component-by-component audit, asset forensics, portfolio content integrity review, and readiness assessment for the Portfolio 2027 transformation.

---

## 1. Executive Summary

The existing codebase is a single-page React 18 + TypeScript + Vite 5 + Tailwind CSS 3 portfolio generated and previously hosted inside **Lovable** (project ID `1f226124-cd8c-4ac7-ae6b-cd4f4d931bca`). Visually, it implements an Obsidian + Electric Violet dark Bento UI (`#08080B` background, `#111117` surface, `#8B5CF6` violet, `#22D3EE` cyan) with 13 stacked homepage sections rendered from a single route (`/`).

While the core React/Vite/Tailwind foundation is sound and **does not require a framework migration**, the repository is **not currently production-ready for independent hosting** due to six systemic issues:

1. **Broken Lovable Platform Coupling:** `index.html` loads `https://cdn.gpteng.co/gptengineer.js` in production and points OG/Twitter previews to `lovable.dev`; `src/lib/portfolio-data.ts` resolves the author's portrait through a Lovable-only R2 runtime proxy URL (`/__l5e/assets-v1/...`) that returns **404** outside Lovable; `bun.lockb` embeds Lovable's private Artifact Registry URLs (`europe-west4-npm.pkg.dev/lovable-core-prod/...`).
2. **Broken Deterministic Builds (`npm ci` Fails):** `package.json` and `package-lock.json` are out of sync (`@fontsource/dm-sans` and `@fontsource/space-grotesk` are missing from `package-lock.json`), breaking clean CI/CD installs.
3. **Unverified & Fabricated Portfolio Claims:** `OpenSource.tsx` hardcodes fabricated star/fork counts and renders a fake `Math.sin()` contribution heatmap; `Testimonials.tsx` publishes anonymous unverified quotes; `Stats.tsx` and `Hero.tsx` display the same five unverified statistics back-to-back; `PROJECTS` includes duplicate entries, `demo: "#"` dead links, generic profile URLs instead of project links, and 25 external Unsplash placeholders.
4. **Heavy Boilerplate & Asset Bloat:** Out of 51 runtime npm dependencies and 49 `src/components/ui/` files (4,748 lines), only 3 UI overlays are mounted in `App.tsx` (and none are actively triggered). The production `dist/` directory is **3.41 MB**, of which **2.59 MB (76.1%)** consists of 3 unreferenced PNGs in `public/lovable-uploads/` (including two byte-for-byte duplicates).
5. **Accessibility, Motion & Functional Gaps:** Zero `prefers-reduced-motion` support across CSS animations, `<Particles>` canvas loop, `<CountUp>`, `<Reveal>`, and `<Testimonials>`; inaccessible custom video modal (no `role="dialog"`, Escape key, or focus trap); invalid HTML `<ol><div><li>` nesting in `Workflow.tsx`; fixed navbar anchor overlap; `mailto:`-only contact section with no real backend form.
6. **Code Quality & Security Debt:** TypeScript `strict` mode is disabled in `tsconfig.json` and `tsconfig.app.json`; `npm run lint` fails with **5 errors and 7 warnings**; `npm audit` against `package-lock.json` flags **26 vulnerabilities** (1 critical, 17 high, 6 moderate, 2 low) — mostly from outdated/unused dependencies.

---

## 2. Project Protection & Baseline Recording

Before inspecting build behavior or writing audit documentation:

| Safety Control | Status | Details |
| :--- | :--- | :--- |
| Lossless File Backup | Completed | `backups/ali-digital-canvas-pre-audit-backup-2026-12-08.zip` (104 files, includes dotfiles `.gitignore` and `.idx/dev.nix`). Secondary copy saved in conversation scratch storage. |
| Git Initialization | Completed | Initialized on `main` (`git init -b main`); baseline commit `b91bc87`; annotated tag `pre-audit-baseline`. |
| Original Files Preserved | Verified | Zero original source, config, lockfile, or asset files modified or deleted (`git status` clean prior to adding `docs/`). |
| Environment Tooling | Verified | Windows, Node.js `v22.17.0`, npm `11.3.0`, Git `2.49.0.windows.1`, Bun not installed (`NO_BUN`). |

### Recorded Directory Structure (Pre-Audit Baseline: 104 Files)

```text
ali-digital-canvas-main1/
├── .gitignore                        (253 B)
├── .idx/
│   └── dev.nix                       (425 B — Project IDX template with Svelte/Vue extensions)
├── bun.lockb                         (203,000 B — Binary Bun lockfile with Lovable private registry URLs)
├── components.json                   (413 B — shadcn/ui configuration)
├── eslint.config.js                  (789 B — ESLint 9 flat config)
├── index.html                        (1,380 B — Contains gptengineer.js + lovable.dev OG tags)
├── mahmoud-about.jpg                 (606,629 B — Exact original portrait placed at repo root)
├── package-lock.json                 (252,906 B — Out of sync with package.json; contains lovable-tagger)
├── package.json                      (2,777 B — 51 runtime deps, 17 devDeps)
├── postcss.config.js                 (80 B)
├── public/
│   ├── favicon.ico                   (1,150 B — Single 16x16 icon)
│   ├── lovable-uploads/
│   │   ├── 404d7c76-4e3a-4b7f-b363-9a4756373546.png  (625,569 B — Unreferenced portrait PNG)
│   │   ├── b492fd2f-bf72-4eb8-952e-a619a2158d87.png  (625,569 B — Exact duplicate of 404d7c76)
│   │   └── e0fb95c5-2109-4682-b0ad-50ee2592f2e5.png  (1,466,437 B — Unreferenced 3D illustration PNG)
│   ├── placeholder.svg               (3,253 B — Unused default placeholder)
│   └── robots.txt                    (160 B — Generic allow-all, no Sitemap URL)
├── README.md                         (2,149 B — Lovable project template)
├── src/
│   ├── App.css                       (606 B — Unused Vite template stylesheet)
│   ├── App.tsx                       (811 B — QueryClientProvider + unused Toasters + 2 routes)
│   ├── index.css                     (4,312 B — Design tokens, utilities, keyframes)
│   ├── main.tsx                      (407 B — React root + 6 @fontsource imports)
│   ├── vite-env.d.ts                 (38 B)
│   ├── assets/
│   │   └── mahmoud-about.jpg.asset.json (392 B — Lovable R2 pointer /__l5e/assets-v1/...)
│   ├── components/
│   │   ├── portfolio/                (21 files, 1,260 lines — actual portfolio UI)
│   │   └── ui/                       (49 files, 4,748 lines — 45 unused shadcn/ui components)
│   ├── hooks/
│   │   ├── use-mobile.tsx            (19 lines — unused outside ui/sidebar.tsx)
│   │   └── use-toast.ts              (191 lines — unused outside ui/toaster.tsx)
│   ├── lib/
│   │   ├── portfolio-data.ts         (369 lines — centralized data + YouTube ID parser)
│   │   └── utils.ts                  (6 lines — cn() helper)
│   └── pages/
│       ├── Index.tsx                 (39 lines — renders all 13 sections + Navbar + Footer)
│       └── NotFound.tsx              (36 lines — styled 404 fallback)
├── tailwind.config.ts                (3,626 B)
├── tsconfig.app.json                 (635 B — strict: false)
├── tsconfig.json                     (396 B — strictNullChecks: false, noImplicitAny: false)
├── tsconfig.node.json                (481 B — strict: true for vite.config.ts only)
└── vite.config.ts                    (471 B — imports componentTagger from lovable-tagger)
```

---

## 3. Build, Typecheck, Lint & Security Baseline Verification

All checks were executed against the unmodified original codebase (`npm install --no-package-lock` used strictly to populate gitignored `node_modules/` without mutating tracked lockfiles).

| Check | Command | Exit Code | Result & Key Findings |
| :--- | :--- | :---: | :--- |
| Clean Lockfile Install | `npm ci` | `1` (FAIL) | `EUSAGE`: `package-lock.json` is missing `@fontsource/dm-sans` and `@fontsource/space-grotesk`. Fails CI pipelines. |
| Unlocked Install | `npm install --no-package-lock` | `0` (PASS) | Installed 424 packages; reported 7 vulnerabilities on fresh resolution (4 moderate, 3 high) and deprecation warnings for `recharts@2.15.4` and `eslint@9.39.5`. |
| Production Build | `npm run build` | `0` (PASS) | `vite v5.4.21` transformed 1,699 modules in `8.41s`. Emitted `dist/` = **3,570,923 B (3.41 MB)**. Monolithic JS bundle = **393.28 kB** (`122.19 kB` gzip). CSS = **79.75 kB** (`13.26 kB` gzip). Copies 2.59 MB of unused `lovable-uploads/*.png` into `dist/`. |
| TypeScript (Current Config) | `npx tsc --noEmit` | `0` (PASS) | Passes only because `tsconfig.app.json` disables `strict`, `noImplicitAny`, `strictNullChecks`, `noUnusedLocals`, and `noUnusedParameters`. |
| TypeScript (Strict + Unused) | `npx tsc -p tsconfig.app.json --noEmit --strict --noUnusedLocals --noUnusedParameters` | `2` (FAIL) | 2 errors in unused `src/components/ui/calendar.tsx` (`TS6133` unused `_props`). Portfolio components currently pass `--strict`, meaning enabling strict mode is low-friction once `Reveal.tsx` `any` casts and unused UI files are cleaned. |
| ESLint | `npm run lint` | `1` (FAIL) | **12 problems (5 errors, 7 warnings)**: `Reveal.tsx` (2 `no-explicit-any` errors), `tailwind.config.ts` (1 `no-require-imports` error), unused `ui/command.tsx` & `ui/textarea.tsx` (2 `no-empty-object-type` errors), plus 7 `react-refresh/only-export-components` warnings in `src/components/ui/`. |
| Lockfile Security Audit | `npm audit` | `1` (FAIL) | **26 vulnerabilities** against `package-lock.json` (**1 critical**, **17 high**, **6 moderate**, **2 low**), including `cross-spawn` (critical), `@remix-run/router` / `react-router-dom` (high XSS/Open Redirect), `rollup` (high path traversal), `postcss` (high), `lodash` via unused `recharts` (high), `zod` (high). |

### Dependency Utilization Summary

Out of **51 runtime `dependencies`** in `package.json`:
- **Actively used by portfolio UI (7 packages):** `react`, `react-dom`, `react-router-dom`, `lucide-react`, `@fontsource/dm-sans`, `@fontsource/space-grotesk`, plus `clsx` / `tailwind-merge` (via `cn()`).
- **Mounted in `App.tsx` with zero usage in portfolio (5 packages):** `@tanstack/react-query` (zero queries/mutations), `sonner`, `next-themes` (without `<ThemeProvider>`), `@radix-ui/react-toast`, `@radix-ui/react-tooltip`.
- **Completely unreferenced in production bundle (38+ packages):** 24 unused `@radix-ui/*` packages, `recharts`, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `react-day-picker`, `react-resizable-panels`, `vaul`, `class-variance-authority`, `tailwindcss-animate` (runtime dependency even though only used in `tailwind.config.ts`), plus `react-hook-form`, `@hookform/resolvers`, and `zod` (currently unused, **retain** for the upgraded Contact form and schema validation).

---

## 4. Component-by-Component Audit (`src/components/portfolio/`)

All 21 files under `src/components/portfolio/` (1,260 total lines) were inspected line by line.

### Summary Classification Matrix

| Component | Lines | Classification | Independent Page Candidate? | Key Issues (Functional / A11y / Perf) |
| :--- | :---: | :--- | :---: | :--- |
| `Navbar.tsx` | 113 | **Functional Improvement + Redesign** | No (Global Shell) | Missing `aria-expanded`, `aria-controls`, Escape-to-close, click-outside close, skip-to-content link, scrollspy, mobile "Hire Me" button, and language switcher (`EN`/`AR`). Fixed header overlaps anchored sections (no `scroll-mt-*`). Uses `<a href="#...">` hash links that break when multi-page routes are added. |
| `Hero.tsx` | 122 | **Redesign** | No (Home) | Displays `STATS` (5 unverified metrics) immediately above `<Stats />` which repeats the exact same 5 numbers. Repeats "Download Resume" CTA twice inside Hero (3× total with Navbar). Renders `<Particles>` continuously with high GPU/CPU cost. |
| `Stats.tsx` | 28 | **Remove / Replace** | No | Duplicates `Hero.tsx` metrics verbatim immediately below the Hero fold; all 5 values (`20+`, `15+`, `10+`, `6+`, `3+`) are unverified. Odd 5-card grid creates a 1-card orphan row on 2-column mobile screens. Replace with verified proof-strip only if backed by evidence. |
| `About.tsx` | 50 | **Redesign + Fix Broken Asset** | **Yes (`/about`)** | Portrait uses `PERSONAL.avatar` = `/__l5e/assets-v1/...` (broken 404 outside Lovable) with no `onError` fallback or explicit `width`/`height` (CLS risk). Hardcodes `pillars` inline instead of centralized i18n content module. |
| `Services.tsx` | 47 | **Reusable (Minor Polish)** | Optional (`/services`) | Clean bento grid (`md:grid-cols-3` with `md:col-span-2` spans). Good visual hierarchy. Needs i18n extraction, clearer engagement CTAs linking to Contact with pre-selected service type, and verification of tool claims (`Zapier`, `Make`, `n8n`, `ComfyUI`, etc.). |
| `TechStack.tsx` | 40 | **Reusable (Minor Polish)** | No | Clean categorized badge cards. Needs verification against actual verified project stacks (e.g., claims `Next.js`, `Python`, `PostgreSQL`, `Firebase`, `Supabase`, `Docker` while this portfolio itself is Vite/React). |
| `Projects.tsx` | 98 | **Redesign + Functional Improvement** | **Yes (`/projects` & `/projects/:slug`)** | Renders 19 unverified cards with Unsplash placeholders, 4 broken `demo: "#"` links (opening new blank tabs!), generic profile links for GitHub/Behance, duplicate `Content Strategist Agent`, dead non-interactive `View ↗` span on cards without demo links, missing `type="button"` and `aria-pressed` on filter pills, and no case-study detail view. |
| `Workflow.tsx` | 59 | **Reusable + Fix HTML Semantics** | No | **Invalid HTML:** `<ol>` wraps `<Reveal>` (`<div>`) which wraps `<li>` — violates HTML5 list content model and breaks screen reader list announcements. Fix by using `<Reveal as="li">` or wrapping inner content inside `<li>`. |
| `Certifications.tsx` | 32 | **Functional Improvement (Hold Pending Verification)** | Merge into `/about` | Claims `"Continuous learning, verified."` yet displays **zero credential IDs, zero verification URLs, and zero issuing dates/badges**. Cannot claim "verified" without proof links. |
| `OpenSource.tsx` | 60 | **Remove or Full Rebuild** | Optional (`/open-source` or section in `/projects`) | **Severe Trust Risk:** Hardcodes 4 repos with fabricated `stars`/`forks` (128/22, 96/14, 74/9, 61/7), links every card to generic `https://github.com/mahmoudali002`, and renders a **100% fake sine-wave contribution heatmap** (`Math.sin(i * 0.7)`). 52-column grid collapses into unreadable micro-slivers on mobile viewports. Must remove fabricated numbers and fake graph immediately upon implementation phase. |
| `Behance.tsx` | 61 | **Redesign / Merge or Promote** | **Yes (`/creative`)** | Duplicates the first 6 `"Creative AI"` cards already shown directly above in `Projects.tsx` (same Unsplash placeholders, same generic `behance.net/mahmoudali002` link). Should either become an independent `/creative` showcase with real original visual assets and per-project Behance URLs, or be consolidated cleanly without duplicating `Projects.tsx`. |
| `Videos.tsx` | 99 | **Functional Improvement** | Optional (`/media` or `/videos`) | Custom modal lacks `role="dialog"`, `aria-modal="true"`, `aria-label`, Escape key handler, focus trap, and body scroll lock. Should use Radix `Dialog`. Thumbnail uses `hqdefault.jpg` (4:3 letterboxed with black bars on 16:9 container) and falls back to Unsplash placeholders. Two YouTube Shorts URLs are forced into horizontal 16:9 embeds. `iframe` lacks `referrerPolicy="strict-origin-when-cross-origin"`; prefer `youtube-nocookie.com` privacy-enhanced embeds. |
| `Testimonials.tsx` | 60 | **Remove Pending Real Consent & Attribution** | No | All 3 quotes are anonymous generic placeholders (`Product Lead / SaaS Startup`, etc.). Auto-advances every 7s with no hover/focus pause, no `prefers-reduced-motion` support, no `aria-live`, and non-clickable dot `<span>` indicators. |
| `Contact.tsx` | 86 | **Major Functional Upgrade** | **Yes (`/contact`)** | Uses `mailto:` link for "Start a Project" — fails for users without a configured desktop mail client, provides no structured project inquiry fields, no validation, no spam protection, and exposes raw email/phone directly to scrapers. Must upgrade to a server-backed validated inquiry form (see Section 5.4). |
| `Footer.tsx` | 73 | **Reusable (Minor Fix)** | No (Global Shell) | Clean 3-column layout. Bug: `SOCIALS` includes `{ name: "Email", url: "mailto:..." }` and `Footer.tsx` applies `target="_blank" rel="noopener noreferrer"` to ALL items including `mailto:` (opens an empty browser tab in several desktop browsers). Needs hash-link updates for multi-page routing + Arabic/RTL alignment. |
| `AICore.tsx` | 29 | **Redesign / Responsive Fix** | No (Visual Widget) | Hardcoded `translateX(140px)` on orbiting dots overflows/clips on narrow mobile screens (`< 340px`). Infinite CSS animations ignore `prefers-reduced-motion`. |
| `AmbientGlow.tsx` | 8 | **Remove (Dead Code)** | No | Never imported anywhere in the repository (`0` references). |
| `CountUp.tsx` | 34 | **Functional Improvement** | No (Utility) | Does not cancel `requestAnimationFrame` on unmount (memory leak risk); ignores `prefers-reduced-motion`; renders `0` until scrolled into view (hurts crawlers and non-JS/reduced-motion users). |
| `Particles.tsx` | 75 | **Performance & A11y Rewrite (or Replace with Lightweight CSS/SVG)** | No (Visual Widget) | Unbounded continuous `requestAnimationFrame` loop with $O(n^2)$ pairwise distance calculations (up to 70 particles = 2,415 `Math.hypot` calls/frame @ 60fps = ~145k ops/sec) running even when offscreen (`IntersectionObserver` not used) or when tab is inactive (`visibilitychange` not used). Does not re-normalize dot coordinates on window resize; ignores `prefers-reduced-motion`. |
| `Reveal.tsx` | 46 | **Functional Improvement** | No (Utility) | Causes 2 ESLint `no-explicit-any` errors (`Tag as any`, `ref as any`). Ignores `prefers-reduced-motion`. Sets `opacity: 0` inline until `IntersectionObserver` fires (`threshold: 0.15, rootMargin: "0px 0px -60px 0px"`), risking permanently invisible tall elements on short mobile screens and harming LCP when wrapping above-the-fold Hero content! |
| `SectionHeader.tsx` | 40 | **Reusable** | No (Shared Primitive) | Clean, consistent eyebrow + heading + description pattern. Needs logical text-alignment (`text-start` instead of `text-left`) for future Arabic RTL support and should avoid wrapping critical above-the-fold headings in delayed `Reveal`. |

---

## 5. Audit of Existing Functionality

### 5.1 Mobile Navigation (`Navbar.tsx`)
- **Current State:** Renders a hamburger `<button>` below `lg` (`1024px`) toggling an inline dropdown panel containing the 7 section links and "Download Resume".
- **Gaps Found:**
  - Missing `type="button"`, `aria-expanded={open}`, and `aria-controls="mobile-nav"`.
  - Cannot be closed via `Escape` key or clicking outside.
  - Omits the `"Hire Me"` CTA that appears on `md+` desktop viewports.
  - Because `<header>` is `fixed top-0 z-50`, clicking any `#section` link scrolls the section title behind the floating header (no `scroll-mt-24` on sections).
  - No skip-to-main-content link for keyboard navigation.

### 5.2 Project Filtering (`Projects.tsx`)
- **Current State:** Client-side React state (`filter`) across 4 buttons (`All`, `AI Applications`, `AI Agents`, `Creative AI`).
- **Gaps Found:**
  - Filter buttons lack `type="button"` and `aria-pressed={filter === c}`.
  - No item counts displayed on filter tabs; filter state is not synced to URL query params (`?category=...`), so filtered views cannot be shared or bookmarked.
  - Re-keying cards on filter change triggers `Reveal` entrance delays again, causing sluggish fade-in lag when toggling tabs.

### 5.3 YouTube Video Previews (`Videos.tsx`, `getYoutubeId`)
- **Current State:** Extracts 11-character YouTube IDs via `getYoutubeId()` (supports `watch?v=`, `youtu.be/`, and `shorts/`), displays `https://i.ytimg.com/vi/${id}/hqdefault.jpg` with `onError` fallback to Unsplash, and plays `https://www.youtube.com/embed/${active}?autoplay=1` inside an overlay div.
- **Gaps Found:**
  - Modal overlay is an inaccessible `<div>` (no `role="dialog"`, `aria-modal="true"`, Escape key close, focus return, or scroll lock).
  - `hqdefault.jpg` is 4:3 (480×360) with baked-in black top/bottom bars; inside `aspect-video` with `object-cover`, thumbnails appear cropped or soft compared to `maxresdefault.jpg` / `sddefault.jpg` or local WebP posters.
  - Shorts (`Huug1df6Xq8`, `YDLYVIZwk4M`) are vertical 9:16 videos embedded inside a 16:9 desktop player.
  - Uses standard `youtube.com/embed` instead of privacy-enhanced `youtube-nocookie.com/embed`.
  - No fallback message if `getYoutubeId(url)` fails (clicking the button silently does nothing).

### 5.4 Contact Interactions (`Contact.tsx`) — Required Server-Backed Upgrade
- **Current State:** `"Start a Project"` button is `<a href="mailto:mahmoudali002@gmail.com">`. Side cards display direct `mailto:` email, `tel:+201064010060` phone, and `"Cairo, Egypt"`.
- **Why `mailto:` Is Inadequate:**
  - Fails silently on webmail-only users (Gmail/Outlook web users with no OS mail protocol handler).
  - No structured inquiry capture (project type, budget/timeline, message, locale).
  - No delivery confirmation, error recovery, rate limiting, or bot protection.
  - Exposes raw email and phone number directly in static HTML for scrapers/spammers.
- **Required Upgrade Architecture (Target Portfolio 2027):**
  - Build a real accessible form using the already-installed `react-hook-form` + `zod` + `@hookform/resolvers` + `sonner` toast feedback.
  - Fields: Name, Email, Service/Project Type (pre-selectable via query param from Services), Budget/Timeline (optional), Message, hidden honeypot field, plus Cloudflare Turnstile (or equivalent non-intrusive anti-spam challenge).
  - Submit via an abstract `ContactService` client (`POST /api/contact`) with JSON payload validation on both client and server, server-side rate limiting, and transactional email delivery (e.g., Resend / Postmark / Brevo / SMTP) — completely portable across Cloudflare Pages Functions, Vercel Functions, Netlify Functions, or a Node/Express container on a VPS.
  - Provide direct copy-to-clipboard email action + fallback `mailto:` only as a secondary escape hatch.

### 5.5 CV / Resume Download
- **Current State:** Hardcoded Google Drive view URL (`https://drive.google.com/file/d/1lWuOhNXDV5fWC67D9L5D_qc1VIBj8qBC/view?usp=sharing`) repeated **3 times** (Navbar, Hero CTA, Hero bottom bar).
- **Risks & Improvements:**
  - External Google Drive links can break, change permissions, require Google login in corporate networks, or serve stale versions without version control.
  - **Recommendation:** Host a versioned, clean PDF locally in `public/downloads/Mahmoud-Ali-CV.pdf` (plus optional Arabic version later) with `download` attribute and optional external mirror, reducing repetition to 1 primary CTA in Navbar/About and 1 in Hero.

### 5.6 Social Links
- **Current State:** 6 links in `SOCIALS` (`GitHub`, `LinkedIn`, `YouTube`, `Behance`, `Instagram`, `Email`).
- **Gaps Found:**
  - `Footer.tsx` renders `mailto:` with `target="_blank" rel="noopener noreferrer"` — should omit `target="_blank"` for `mailto:` and `tel:` URIs.
  - All social profiles should be verified by Mahmoud for active status, consistent handle (`mahmoudali002` vs `MahmoudAli-002`), and whether phone number `+201064010060` should remain publicly exposed on the web.

### 5.7 Animation Behavior
- **Current State:** Mix of CSS `@keyframes` (`float`, `spin-slow`, `spin-slower`, `glow-pulse`, Tailwind `animate-ping`), canvas `requestAnimationFrame` (`Particles.tsx`), JS `requestAnimationFrame` (`CountUp.tsx`), `IntersectionObserver` transitions (`Reveal.tsx`), and `setInterval` auto-carousel (`Testimonials.tsx`).
- **Gaps Found:**
  - **Zero `@media (prefers-reduced-motion: reduce)` handling** in CSS (`src/index.css`) or JS components (`Particles`, `CountUp`, `Reveal`, `Testimonials`).
  - `Reveal.tsx` hides initial Hero elements at `opacity: 0` before hydration/observer callback, delaying First Contentful Paint / Largest Contentful Paint (LCP).
  - `html { scroll-behavior: smooth; }` also lacks a `prefers-reduced-motion` override.

### 5.8 Responsive Layout
- **Current State:** Tailwind mobile-first breakpoints (`sm`, `md`, `lg`) with `container-custom` (`max-w-7xl`).
- **Gaps Found:**
  - `AICore.tsx` orbit radius is hardcoded (`translateX(140px)`), clipping outside narrow mobile viewports.
  - `OpenSource.tsx` 52-column heatmap grid (`grid-cols-[repeat(52,minmax(0,1fr))]`) squishes columns to `< 3px` on mobile without horizontal scrolling.
  - `Stats.tsx` 5-card grid leaves 1 orphaned card on row 3 on mobile (`grid-cols-2`).
  - Fixed header obscures `#anchor` targets due to missing `scroll-margin-top`.

### 5.9 Error Handling & Observability
- **Current State:** Only `NotFound.tsx` exists for unmatched routes (and logs `console.error` on 404).
- **Gaps Found:**
  - No top-level React `ErrorBoundary` — any runtime error white-screens the entire portfolio.
  - No image `onError` fallbacks on `About.tsx`, `Projects.tsx`, or `Behance.tsx` (critical given broken `PERSONAL.avatar` and third-party Unsplash hotlinks).
  - `src/components/ui/sonner.tsx` calls `useTheme()` from `next-themes` without a `<ThemeProvider>` mounted in `App.tsx`.

---

## 6. Cross-Reference to Companion Audit Deliverables

- **Lovable Decoupling Checklist:** [docs/LOVABLE_REMOVAL_PLAN.md](LOVABLE_REMOVAL_PLAN.md)
- **Data Integrity & Record Classification:** [docs/PROJECT_DATA_AUDIT.md](PROJECT_DATA_AUDIT.md)
- **Owner Sign-Off Questionnaire:** [docs/CONTENT_VERIFICATION_REQUIRED.md](CONTENT_VERIFICATION_REQUIRED.md)
- **Complete Asset Forensics & Media Strategy:** [docs/ASSET_INVENTORY.md](ASSET_INVENTORY.md)
- **Portfolio 2027 Target Architecture:** [docs/TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md)
- **Phased Execution Roadmap:** [docs/IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md)
- **Hosting Evaluation & Recommendation:** [docs/HOSTING_COMPARISON.md](HOSTING_COMPARISON.md)
- **Prioritized Defect Register:** [docs/KNOWN_ISSUES.md](KNOWN_ISSUES.md)
