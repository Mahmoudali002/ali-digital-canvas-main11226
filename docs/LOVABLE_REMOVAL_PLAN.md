# Lovable Dependency & Platform Removal Plan

**Status:** Audit & Preparation Only (No original files modified yet — awaiting approval)  
**Identified Lovable Project ID:** `1f226124-cd8c-4ac7-ae6b-cd4f4d931bca`

This document catalogs every Lovable / GPT Engineer dependency, runtime script, metadata tag, private registry artifact, and platform-managed asset reference discovered in `ali-digital-canvas-main1`, along with the exact non-destructive removal and replacement procedure.

---

## 1. Complete Inventory of Lovable & Platform References

| # | File | Exact Line(s) / Location | Reference Found | Severity | Planned Action |
| :-: | :--- | :--- | :--- | :---: | :--- |
| 1 | `index.html` | Lines 24–25 | `<!-- IMPORTANT: DO NOT REMOVE THIS SCRIPT TAG OR THIS VERY COMMENT! -->` and `<script src="https://cdn.gpteng.co/gptengineer.js" type="module"></script>` | **Critical** | Remove both the comment and `<script>` tag completely. Eliminates third-party code execution in production. |
| 2 | `index.html` | Lines 15 & 19 | `<meta property="og:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />` and `<meta name="twitter:image" content="https://lovable.dev/opengraph-image-p98pqg.png" />` | **High** | Replace with self-hosted custom social share image (`/og/mahmoud-ali-og.png`, `1200×630`) using canonical domain URL. |
| 3 | `src/assets/mahmoud-about.jpg.asset.json` | Lines 1–11 (entire file) | Lovable R2 asset manifest (`"url": "/__l5e/assets-v1/76f8813f-64ef-4164-a58b-7171f67ef13f/mahmoud-about.jpg"`, `"project_id"`, `"r2_key"`) | **Critical** | Migrate verified local portrait `./mahmoud-about.jpg` into `src/assets/images/portrait/mahmoud-about.jpg`, update `portfolio-data.ts` to use static ES import, then delete `.asset.json`. |
| 4 | `src/lib/portfolio-data.ts` | Lines 1 & 17 | `import aboutAsset from "@/assets/mahmoud-about.jpg.asset.json";` and `avatar: aboutAsset.url` | **Critical** | Replace with static Vite import from `src/assets/images/portrait/mahmoud-about.jpg` (or WebP/AVIF optimized variant). |
| 5 | `package.json` | Line 78 | `"lovable-tagger": "^1.1.7"` in `devDependencies` | **High** | Uninstall via `npm uninstall lovable-tagger`. |
| 6 | `package.json` | Lines 2 & 9 | `"name": "vite_react_shadcn_ts"` and `"build:dev": "vite build --mode development"` (Lovable preview build script) | **Low** | Rename package to `"mahmoud-ali-portfolio"` (or similar); replace `"build:dev"` with standard scripts (`dev`, `build`, `preview`, `typecheck`, `lint`, `format`). |
| 7 | `vite.config.ts` | Lines 4, 14–15 | `import { componentTagger } from "lovable-tagger";` and `mode === 'development' && componentTagger()` | **High** | Remove import and conditional plugin call; keep clean `plugins: [react()]` (plus optional build optimizations). |
| 8 | `package-lock.json` | Line 73 & Lines 5040–5465+ | Root devDep `"lovable-tagger": "^1.1.7"`, `node_modules/lovable-tagger`, and 24 nested `node_modules/lovable-tagger/node_modules/@esbuild/*` + `esbuild` entries. Also missing `@fontsource/dm-sans` and `@fontsource/space-grotesk` (desynced). | **High** | Delete stale `package-lock.json` after removing `lovable-tagger` (and unused dependencies) and regenerate cleanly with `npm install`, then verify `npm ci` passes. |
| 9 | `bun.lockb` | Binary lockfile (203,000 B) | Embeds `lovable-tagger@1.1.7` **AND private Lovable Google Artifact Registry URLs**: `https://europe-west4-npm.pkg.dev/lovable-core-prod/sandbox-npm-cache/@fontsource/space-grotesk/-/space-grotesk-5.2.10.tgz` and `.../@fontsource/dm-sans/-/dm-sans-5.2.8.tgz` | **Critical** | Delete `bun.lockb` completely and standardize on a single package manager (`npm` with clean `package-lock.json`, or `pnpm` with `pnpm-lock.yaml`). Never ship two diverging lockfiles. |
| 10 | `README.md` | Lines 1–73 (entire file) | Lovable boilerplate referencing `https://lovable.dev/projects/1f226124-cd8c-4ac7-ae6b-cd4f4d931bca`, Lovable editing instructions, and `docs.lovable.dev` custom domain guide. | **Medium** | Replace with a clean engineering `README.md` covering project overview, local setup, architecture, scripts, content update workflow, and deployment guide. |
| 11 | `public/lovable-uploads/` | 3 PNG files (2.59 MB total) | `404d7c76-4e3a-4b7f-b363-9a4756373546.png` (625 KB), `b492fd2f-bf72-4eb8-952e-a619a2158d87.png` (625 KB — exact duplicate), `e0fb95c5-2109-4682-b0ad-50ee2592f2e5.png` (1.47 MB). **Verified: 0 references anywhere in codebase.** | **High** | **Preserve original non-duplicate media:** move/copy `404d7c76-...png` to `src/assets/images/portrait/mahmoud-portrait-alt.png` (or archive) and `e0fb95c5-...png` to `src/assets/images/creative/pastel-pier-3d.png` (converted to WebP when used). Remove duplicate `b492fd2f-...png` and empty `public/lovable-uploads/` directory only after asset migration is confirmed. |
| 12 | `public/placeholder.svg` | Entire file (3,253 B) | Default Lovable/shadcn generic grey SVG placeholder (**0 references in codebase**). | **Low** | Remove during asset cleanup phase once verified unused. |
| 13 | `.idx/dev.nix` | Entire file (425 B) | Project IDX template containing irrelevant `svelte.svelte-vscode` and `vue.volar` IDE extensions. | **Low** | Remove or replace with a clean React/TS devcontainer/IDX config only if Mahmoud uses Project IDX / Firebase Studio. |

---

## 2. Why `bun.lockb` Is a Hidden Supply-Chain & CI Risk

Binary inspection of `bun.lockb` revealed two specific findings that are not visible by casually glancing at `package.json`:

1. **Private Registry Lock-In:** When `@fontsource/dm-sans` and `@fontsource/space-grotesk` were added inside Lovable's sandbox, Bun resolved them from Lovable's internal GCP Artifact Registry proxy:
   - `https://europe-west4-npm.pkg.dev/lovable-core-prod/sandbox-npm-cache/@fontsource/space-grotesk/-/space-grotesk-5.2.10.tgz`
   - `https://europe-west4-npm.pkg.dev/lovable-core-prod/sandbox-npm-cache/@fontsource/dm-sans/-/dm-sans-5.2.8.tgz`
   Any CI/CD environment running `bun install --frozen-lockfile` outside Lovable's sandbox network will fail or hang attempting to pull from `lovable-core-prod`.
2. **Lockfile Divergence:** Because Lovable updated `bun.lockb` without updating `package-lock.json`, `npm ci` currently fails immediately with `EUSAGE` (`Missing: @fontsource/dm-sans@5.3.1 from lock file`, `Missing: @fontsource/space-grotesk@5.3.1 from lock file`).

---

## 3. Step-by-Step Safe Removal Sequence (To Execute After Approval)

All steps below are designed to be executed on a dedicated Git branch (`chore/remove-lovable-dependencies`) created from the verified `pre-audit-baseline` tag:

1. **Create working branch:**
   - `git checkout -b chore/remove-lovable-dependencies`
2. **Migrate assets BEFORE removing Lovable asset files:**
   - Verify SHA-256 hashes of `./mahmoud-about.jpg` and the 3 files in `public/lovable-uploads/`.
   - Copy `./mahmoud-about.jpg` → `src/assets/images/portrait/mahmoud-about.jpg` (confirming owner preference).
   - Copy unique preserved assets from `public/lovable-uploads/`:
     - `404d7c76-4e3a-4b7f-b363-9a4756373546.png` → `src/assets/images/portrait/mahmoud-portrait-alt.png` (alternate portrait, archived/optional)
     - `e0fb95c5-2109-4682-b0ad-50ee2592f2e5.png` → `src/assets/images/creative/pastel-pier-3d.png` (original 3D artwork)
   - Update `src/lib/portfolio-data.ts` to import `mahmoudAboutImg` via Vite static ES import instead of `mahmoud-about.jpg.asset.json`.
   - Delete `src/assets/mahmoud-about.jpg.asset.json`, the duplicate `b492fd2f-...png`, the migrated originals under `public/lovable-uploads/`, and the root copy `./mahmoud-about.jpg` (after confirming backup integrity).
3. **Clean `vite.config.ts` and `index.html`:**
   - Remove `componentTagger` import and usage from `vite.config.ts`.
   - Remove `cdn.gpteng.co/gptengineer.js` and its warning comment from `index.html`.
   - Replace `lovable.dev/opengraph-image-p98pqg.png` in `og:image` and `twitter:image` with local `/og/og-image.png`.
4. **Clean `package.json` and lockfiles:**
   - Remove `"lovable-tagger"` from `package.json`.
   - Rename package from `"vite_react_shadcn_ts"` and remove `"build:dev"`.
   - Delete `bun.lockb` and stale `package-lock.json`.
   - Regenerate `package-lock.json` cleanly against public `https://registry.npmjs.org/`.
5. **Rewrite `README.md`:**
   - Replace Lovable template with independent Portfolio 2027 engineering documentation.
6. **Verify Complete Zero-Lovable Footprint:**
   - Run automated regex scan across the entire repo (`lovable|gpteng|__l5e|lovable-core-prod|1f226124|r2_key`) — must return **0 matches** in tracked source/config/lockfiles (excluding `docs/` audit history).
   - Run `npm ci` (clean install test), `npx tsc --noEmit`, `npm run lint`, and `npm run build`.
   - Inspect emitted `dist/index.html` and `dist/` bundle to confirm zero `gpteng.co`, zero `lovable.dev`, zero `/__l5e/`, and zero `lovable-uploads/` remain.
