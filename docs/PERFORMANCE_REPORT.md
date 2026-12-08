# Phase 3 Performance Optimization Report

**Measurement Date:** 2026-12-08  
**Branch:** `feat/phase3-visual-experience`  
**Build Tool:** Vite `5.4.21` (`@vitejs/plugin-react-swc`, Rollup)

---

## 1. Empirical Before / After Comparison (Phase 2 vs. Phase 3)

### 1.1 Primary Portrait LCP Payload Reduction

Generated via reproducible Pillow Lanczos pipeline (`scripts/optimize-portrait.py`) while preserving the verified original `mahmoud-about.jpg` untouched as `<picture>` fallback:

| Asset | Dimensions | Format | Byte Size | Reduction vs. JPEG | Served To |
| :--- | :---: | :---: | :---: | :---: | :--- |
| `public/images/portrait/mahmoud-about.jpg` *(Phase 2 baseline)* | `896×1200` | JPEG | `606,629 B` (`592.4 KB`) | Baseline | Legacy fallback only |
| `public/images/portrait/mahmoud-about-896.webp` *(Phase 3)* | `896×1200` | WebP (`q=84`) | `64,208 B` (`62.7 KB`) | **-89.4%** | Desktop & HiDPI viewports |
| `public/images/portrait/mahmoud-about-480.webp` *(Phase 3)* | `480×643` | WebP (`q=82`) | `25,188 B` (`24.6 KB`) | **-95.8%** | Mobile viewports (`sizes`) |

**LCP & CLS Best Practices Applied (`src/components/media/PortraitImage.tsx`):**
- Explicit `width="896"` and `height="1200"` attributes prevent Cumulative Layout Shift (CLS).
- Above-the-fold Hero portrait sets `loading="eager"`, `decoding="async"`, and `fetchpriority="high"`.
- Below-the-fold media and YouTube thumbnails use `loading="lazy"` and `decoding="async"`.

---

### 1.2 JavaScript Code Splitting & Vendor Caching (`React.lazy()` + Rollup `manualChunks`)

| Bundle Artifact | Phase 2 (Monolithic) | Phase 3 (Split + Lazy Routes) | Gzip Size | Caching Benefit |
| :--- | :---: | :---: | :---: | :--- |
| App Entry (`index.js`) | `396.63 kB` (`121.59 kB` gz) | `71.07 kB` | `22.37 kB` | **-82.1% raw / -81.6% gzip** app shell payload |
| Vendor React (`vendor-react.js`) | *(bundled in index)* | `182.49 kB` | `59.88 kB` | Long-term immutable cache across app releases |
| Vendor UI (`vendor-ui.js`) | *(bundled in index)* | `89.67 kB` | `26.89 kB` | Long-term immutable cache (`@radix-ui`, `lucide-react`, `sonner`) |
| `HomePage.js` *(lazy)* | *(bundled in index)* | `24.07 kB` | `4.44 kB` | Loaded only on `/{locale}/` |
| `VideoGallery.js` *(lazy shared)* | *(bundled in index)* | `25.95 kB` | `9.01 kB` | Loaded only on `/` and `/creative` |
| `ContactPage.js` *(lazy)* | *(bundled in index)* | `11.46 kB` | `3.41 kB` | Loaded only on `/{locale}/contact` |
| `ProjectDetailPage.js` *(lazy)* | *(bundled in index)* | `10.83 kB` | `2.58 kB` | Loaded only on `/{locale}/projects/:slug` |
| `AboutPage.js` *(lazy)* | *(bundled in index)* | `6.15 kB` | `1.75 kB` | Loaded only on `/{locale}/about` |
| `CreativePage.js` *(lazy)* | *(bundled in index)* | `5.91 kB` | `1.90 kB` | Loaded only on `/{locale}/creative` |
| `ProjectsPage.js` *(lazy)* | *(bundled in index)* | `2.61 kB` | `1.18 kB` | Loaded only on `/{locale}/projects` |
| `NotFound.js` *(lazy)* | *(bundled in index)* | `1.82 kB` | `0.88 kB` | Loaded only on invalid routes |
| `index.css` | `42.35 kB` (`7.70 kB` gz) | `48.50 kB` | `8.72 kB` | Complete Light + Dark tokens (+1.02 kB gzip) |
| `index.html` | `1.38 kB` (`0.59 kB` gz) | `3.29 kB` | `1.07 kB` | Includes anti-FOUC script, OG defaults, favicon & manifest links |
| Build Duration | `~9s` | **`8.60s`** | — | **Zero Rollup chunk/import warnings** |

---

## 2. Main-Thread, Rendering & Font Optimizations

1. **Zero Continuous Canvas Loops on Homepage:** Removed the `requestAnimationFrame` `<canvas>` particle animation (`Particles`) and infinite spinning orb from `HomePage`, replacing them with a static SVG architectural motif (`BrandVisual`) for near-zero idle CPU/GPU utilization.
2. **Scoped Self-Hosted Fonts:** Bundled only Latin weights for `Space Grotesk` (`500/600/700`) and `DM Sans` (`400/500`) and Arabic subset weights (`400/500/600/700`) for `IBM Plex Sans Arabic`, avoiding unused Cyrillic/Greek/Vietnamese font subsets and eliminating third-party Google Fonts DNS handshakes.
3. **Zero Third-Party Runtime Bloat:** Added `0` new npm packages in Phase 3 (`npm audit --omit=dev` = `0` vulnerabilities).
4. **Anti-FOUC Theme Bootstrapping:** Inline `270 B` script in `index.html` applies persisted theme before first paint, preventing double-layout repaint flashes.

---

## 3. Core Web Vitals Readiness Summary

- **LCP (Largest Contentful Paint):** High-priority responsive WebP hero portrait (`24.6 KB` mobile / `62.7 KB` desktop) with `fetchpriority="high"` and zero external font-CDN blocking.
- **CLS (Cumulative Layout Shift):** Fixed `width`/`height` dimensions on `<PortraitImage>`, aspect-ratio containers (`aspect-[4/5]`, `aspect-video`, `aspect-[16/10]`), and synchronous theme class setup.
- **INP (Interaction to Next Paint):** Lightweight event handlers, zero continuous main-thread animation loops, deferred lazy route chunks, and non-blocking contact submission state.

*(Note: Real-world Lighthouse / CrUX field metrics require hosting on a live production origin and will be captured post-deployment in Phase 4.)*
