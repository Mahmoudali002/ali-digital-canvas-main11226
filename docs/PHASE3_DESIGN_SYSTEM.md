# Phase 3 Design System — Mahmoud Ali Portfolio 2027

**Document Version:** 1.0  
**Date:** 2026-12-08  
**Branch:** `feat/phase3-visual-experience`

---

## 1. Brand Identity & Positioning

**Official Positioning:**
- **English:** `Mahmoud Ali | Founder & CEO, Mobile Magic | AI Strategist | Creative Technologist | Digital Innovation Leader`
- **Arabic:** `محمود علي | المؤسس والرئيس التنفيذي لـ Mobile Magic | خبير استراتيجيات الذكاء الاصطناعي | تقني إبداعي | قائد الابتكار الرقمي`

**Design Philosophy:**
- **Executive authority over generic AI templates:** Restrained architectural surfaces, structured typography, generous whitespace, crisp borders, and purposeful accent signals.
- **No decorative clutter:** Eliminated continuous `<canvas>` particle loops, excessive glassmorphism, heavy glow noise, and synthetic vanity counters from the homepage.
- **Dual-theme parity:** Full **Dark** (default executive Deep Navy) and **Light** (clean architectural slate-white) modes with semantic CSS variables and anti-FOUC hydration script.

---

## 2. Color Token Architecture

All color tokens are defined as HSL CSS custom properties in `src/index.css` and consumed via Tailwind semantic utilities in `tailwind.config.ts`. No production component relies on dark-only hardcoded `border-white/*` or `bg-white/[0.04]` classes.

| Semantic Token | Dark Theme (Default) | Light Theme | Role |
| :--- | :--- | :--- | :--- |
| `--background` | `219 62% 6%` (`#060D1A`) | `210 40% 98%` (`#F8FAFC`) | Canvas / page background |
| `--foreground` | `210 40% 98%` (`#F8FAFC`) | `222 47% 11%` (`#0F172A`) | Primary headings & body copy |
| `--surface` | `220 56% 10%` (`#0B1528`) | `0 0% 100%` (`#FFFFFF`) | Primary cards & navigation bar |
| `--surface-elevated` | `220 46% 14%` (`#13213A`) | `210 38% 95%` (`#EEF3F9`) | Input fields, pills, secondary surfaces |
| `--primary` | `217 91% 60%` (`#3B82F6`) | `221 83% 53%` (`#2563EB`) | Electric Blue primary actions & active indicators |
| `--primary-foreground` | `210 40% 98%` (`#F8FAFC`) | `0 0% 100%` (`#FFFFFF`) | Text/icons on primary buttons |
| `--accent` | `189 94% 43%` (`#06B6D4`) | `191 91% 36%` (`#0891B2`) | Cyan technical highlights & status signals |
| `--muted-foreground` | `215 24% 70%` (`#9FB0C8`) | `215 19% 35%` (`#475569`) | Supporting descriptions & metadata |
| `--border` | `218 34% 20%` | `214 32% 86%` | Crisp hairline borders & dividers |
| `--success` | `158 64% 45%` | `158 64% 36%` | Delivered contact confirmations & active status |
| `--destructive` | `0 84% 60%` | `0 72% 48%` | Validation errors & alert banners |

---

## 3. Typography & Bilingual System

All fonts are **self-hosted** via `@fontsource` (zero third-party font CDN latency or tracking):

| Context | Font Family | Weights Bundled | Scope |
| :--- | :--- | :--- | :--- |
| English Headings (`font-heading`) | `Space Grotesk` | `500`, `600`, `700` | Latin subset only |
| English Body (`font-sans`) | `DM Sans` | `400`, `500` | Latin subset only |
| Arabic Headings & Body (`html[dir="rtl"]`) | `IBM Plex Sans Arabic` | `400`, `500`, `600`, `700` | Arabic subset only |

**RTL Typography Rules (`src/index.css`):**
- `html[dir="rtl"] body`, `h1–h6`, and `.font-heading` automatically bind to `'IBM Plex Sans Arabic'` with `letter-spacing: 0` (preventing broken Arabic ligatures caused by Latin tracking utilities) and comfortable Arabic line-height (`1.75` body, `1.3` headings).
- All directional margins, paddings, positions, and arrows use logical properties (`start`, `end`, `ms-auto`, `text-start`, `rtl:rotate-180`, `rtl:-scale-x-100`).

---

## 4. Surfaces, Spacing, Elevation & Motion

- **`.executive-card`:** Unified architectural card utility combining `bg-surface`, `1px solid border-border`, subtle elevation shadow, and consistent radius (`rounded-2xl` / `rounded-3xl`).
- **`.architectural-grid`:** Subtle `48px` structural hairline grid (`opacity-60`) used sparingly on Hero and 404 canvases.
- **`BrandVisual` (`src/components/brand/BrandVisual.tsx`):** Pure static SVG geometric lattice motif referencing live CSS theme tokens (`hsl(var(--primary))`, `hsl(var(--accent))`, `hsl(var(--border))`) — zero JS timers or continuous animation frames.
- **Motion discipline:** `Reveal` uses IntersectionObserver with gentle opacity/translate transitions and resolves immediately under `@media (prefers-reduced-motion: reduce)`.

---

## 5. Theme Provider & Anti-FOUC Persistence

- **Files:** `src/theme/context.ts`, `src/theme/use-theme.ts`, `src/theme/ThemeProvider.tsx`
- **Storage key:** `mahmoud_portfolio_theme` (`"dark" | "light"`, default `"dark"`)
- **Anti-FOUC script (`index.html`):** Synchronously applies `.dark` or `.light` and `colorScheme` to `<html>` prior to CSS/React execution, eliminating light/dark flash on reload.
- **`<meta name="theme-color">` sync:** Automatically switches browser chrome tint between `#060D1A` (Dark) and `#F8FAFC` (Light).
