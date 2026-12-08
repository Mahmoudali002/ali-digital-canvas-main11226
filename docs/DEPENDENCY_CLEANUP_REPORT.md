# Dependency & Component Cleanup Report (Phase 1B)

**Executed In:** Commits `d058994` (vulnerable unused packages) & `88e6a9d` (`chore: remove 39 proven-unused dependencies and 47 unused shadcn UI components`)  
**Method:** Automated static import-graph analysis across every `.ts`, `.tsx`, `.js`, `.css`, and build config file (`tailwind.config.ts`, `vite.config.ts`, `postcss.config.js`, `eslint.config.js`). Every removed package and file had **zero** active callers in the portfolio application.

---

## 1. Runtime Dependencies (`dependencies`: 51 → 10)

### Retained Runtime Dependencies (10 — 100% Actively Imported)
| Package | Version | Where Used |
| :--- | :--- | :--- |
| `react` | `^18.3.1` | Core framework |
| `react-dom` | `^18.3.1` | DOM renderer (`src/main.tsx`) |
| `react-router-dom` | `^6.30.6` | Routing (`src/App.tsx`, `src/pages/NotFound.tsx`) |
| `lucide-react` | `^0.462.0` | Icons across portfolio components & `dialog.tsx` |
| `@radix-ui/react-dialog` | `^1.3.4` | Accessible video modal (`src/components/ui/dialog.tsx` → `Videos.tsx`) |
| `sonner` | `^1.7.4` | Toast host (`src/components/ui/sonner.tsx` → `App.tsx`, stripped of `next-themes`) |
| `@fontsource/dm-sans` | `^5.3.1` | Self-hosted body font (`src/main.tsx`) |
| `@fontsource/space-grotesk` | `^5.3.1` | Self-hosted heading font (`src/main.tsx`) |
| `clsx` | `^2.1.1` | Class merging (`src/lib/utils.ts`) |
| `tailwind-merge` | `^2.6.2` | Tailwind class deduplication (`src/lib/utils.ts`) |

### Relocated to `devDependencies` (1)
- `tailwindcss-animate` (`^1.0.7`) — build-time Tailwind plugin imported only in `tailwind.config.ts` (was misclassified in runtime `dependencies`).

### Removed Proven-Unused Dependencies (40 runtime + 2 dev)
- **Removed in Commit `68aa6cf` (Lovable):** `lovable-tagger` (`devDependency`).
- **Removed in Commit `d058994` (Unused + Vulnerable):** `zod` (0 imports), `@tailwindcss/typography` (0 imports, 0 `prose` class usages).
- **Removed in Commit `88e6a9d` (39 Unused Starter Dependencies):**
  - Unused data/state/theme/chart/carousel/date/command/drawer libraries: `@tanstack/react-query`, `recharts`, `next-themes`, `cmdk`, `date-fns`, `embla-carousel-react`, `input-otp`, `react-day-picker`, `react-resizable-panels`, `vaul`, `class-variance-authority`.
  - Unused form packages (zero forms exist in Phase 1; will be freshly installed with patched `zod@4` when building the Phase 3 Contact form): `react-hook-form`, `@hookform/resolvers`.
  - 26 unused `@radix-ui/*` packages: `react-accordion`, `react-alert-dialog`, `react-aspect-ratio`, `react-avatar`, `react-checkbox`, `react-collapsible`, `react-context-menu`, `react-dropdown-menu`, `react-hover-card`, `react-label`, `react-menubar`, `react-navigation-menu`, `react-popover`, `react-progress`, `react-radio-group`, `react-scroll-area`, `react-select`, `react-separator`, `react-slider`, `react-slot`, `react-switch`, `react-tabs`, `react-toast`, `react-toggle`, `react-toggle-group`, `react-tooltip`.

### Added Test `devDependencies` (Commit `0739e39`)
- `@testing-library/react` (`^16.0.1`), `@testing-library/user-event` (`^14.5.2`), `jsdom` (`^25.0.1`) — zero new vulnerabilities; uses Node 22's built-in `node:test` + existing `esbuild`.

---

## 2. Unused shadcn/ui & Starter File Cleanup

| Category | Before | After | Details |
| :--- | :---: | :---: | :--- |
| `src/components/ui/*.tsx` | `49` files (`4,748` lines) | `2` files (`146` lines) | Retained **`dialog.tsx`** (actively wired into `Videos.tsx`) and **`sonner.tsx`** (fixed to use `theme="dark"` without `next-themes`). Removed `47` unreferenced shadcn boilerplate files (restorable anytime via `npx shadcn add <name>`). |
| `src/components/portfolio/*.tsx` | `21` files | `21` files | **All 21 authored portfolio source files preserved** (per policy not to delete original authored source files). |
| Unused starter hooks & CSS | `3` files | `0` files | Removed `src/App.css` (`0` refs), `src/hooks/use-mobile.tsx` (used only by removed `ui/sidebar.tsx`), and `src/hooks/use-toast.ts` (used only by removed `ui/toaster.tsx`). |
| `src/App.tsx` | Wrapped unused `QueryClientProvider`, `TooltipProvider`, duplicate `Toaster` | Clean `ErrorBoundary` + `Sonner` + `BrowserRouter` | Eliminated dead provider overhead from initial bundle. |

---

## 3. Measured Bundle & Workspace Reduction

- **Lines removed in Commit `88e6a9d`:** `-6,578` lines (`+146` lines).
- **Production CSS bundle:** `79.75 kB` (`13.26 kB` gzip) → **`42.45 kB` (`7.62 kB` gzip)** — **-46.8%** reduction.
- **Production JS bundle:** `393.28 kB` (`122.19 kB` gzip) → **`326.63 kB` (`101.20 kB` gzip)** — **-17.0%** reduction (even after adding Radix `Dialog`, `ErrorBoundary`, and `useReducedMotion`).
- **Total `dist/` footprint:** `3.41 MB` → **`1.29 MB`** (**-62.1%**).
- **ESLint warnings:** `8` warnings (all from removed shadcn boilerplate) → **`0` warnings, `0` errors**.
