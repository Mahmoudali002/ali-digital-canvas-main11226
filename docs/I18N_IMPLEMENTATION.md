# Internationalization (i18n) & RTL/LTR Implementation Guide

**Supported Locales:** English (`en`, `dir="ltr"`) and Arabic (`ar`, `dir="rtl"`)  
**Default Locale:** `en`  
**Core Modules:** `src/i18n/{types,utils,en,ar,context,use-locale,LocaleContext}.ts(x)`

---

## 1. Locale Resolution, Persistence & Switching

1. **URL-Driven Source of Truth:** Every canonical route carries its explicit locale prefix (`/en/...` or `/ar/...`). `LocaleLayout` validates `:locale` via `isSupportedLocale()` and mounts `<LocaleProvider locale={locale}>`.
2. **Document Attributes Sync:** On mount and every locale change, `applyDocumentLocale(locale)` synchronizes both `<html lang="en|ar">` and `<html dir="ltr|rtl">`.
3. **Persistence (`localStorage`):** `persistLocale(locale)` stores the active choice under `mahmoud_portfolio_locale` (with safe try/catch for restricted browser contexts).
4. **Browser Detection on First Visit:** When a visitor lands on an unprefixed route (`/`, `/projects`, etc.) without a saved preference, `resolvePreferredLocale()` inspects `navigator.languages` / `navigator.language`: any `ar*` locale redirects to `/ar/...`, otherwise `/en/...`.
5. **Zero-Context-Loss Language Switching:** Clicking the language toggle in `SiteNavbar` invokes `swapLocaleInPath(pathname, targetLocale, search, hash)`:
   - `/en/projects/mobile-magic?category=ai-applications#arch` ↔ `/ar/projects/mobile-magic?category=ai-applications#arch`
   - Preserves current page, slug, query parameters, and anchor hash without sending the visitor back to the homepage.

---

## 2. Typography & RTL/LTR Styling

### Self-Hosted Font Strategy (`src/main.tsx` + `src/index.css` + `tailwind.config.ts`)
- **English (`dir="ltr"`):** `@fontsource/space-grotesk` (`latin-500`, `latin-600`, `latin-700`) for headings + `@fontsource/dm-sans` (`latin-400`, `latin-500`) for body text. Unused Vietnamese, Latin-Ext, and weight-300 files were dropped.
- **Arabic (`dir="rtl"`):** Self-hosted `@fontsource/ibm-plex-sans-arabic` (`arabic-400`, `arabic-500`, `arabic-600`, `arabic-700`) — `0` external CDN dependencies, `0` new npm CVEs, loaded only when Arabic Unicode codepoints render (`unicode-range`).
- **RTL Heading Kerning:** `html[dir="rtl"] h1..h6` resets `letter-spacing: 0` so Arabic connected script renders cleanly without broken ligatures.

### Logical CSS & Icon Mirroring
- Positional utilities use logical properties across all Phase 2 components: `start-*`, `end-*`, `ms-*`, `me-*`, `text-start` (including `SectionHeader.tsx`).
- Directional icons (`ArrowRight`, `ArrowLeft`, `ArrowUpRight`) apply `rtl:rotate-180` or `rtl:-scale-x-100`.
- LTR-inherent values (email addresses, phone numbers like `+201064010060`) explicitly carry `dir="ltr"` inside RTL cards so punctuation and `+` signs never reorder incorrectly.

---

## 3. Translation & Terminology Policy

- All reusable UI chrome strings are strictly typed in `TranslationDictionary` (`src/i18n/types.ts`), guaranteeing compile-time parity between `src/i18n/en.ts` and `src/i18n/ar.ts`.
- Technical product names, frameworks, platforms, and brand names (`React`, `TypeScript`, `Gemini`, `LangChain`, `YouTube`, `GitHub`, `Behance`, `Mobile Magic`) are preserved accurately without awkward literal translation.
- No machine-fabricated claims or invented project descriptions are present in either locale.
