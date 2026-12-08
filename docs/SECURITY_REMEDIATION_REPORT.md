# Security Remediation Report (Phase 1B)

**Audit Date:** 2026-12-08  
**Policy Strictly Observed:** Applied compatible version updates only. **`npm audit fix --force` was NOT executed.** No major framework version bumps were forced without approval.

---

## 1. Vulnerability Remediation Progression

| Stage | Total Findings | Critical | High | Moderate | Low | Notes |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Pre-Audit Baseline** (`b91bc87` stale `package-lock.json`) | **26** | **1** | **17** | **6** | **2** | Stale lockfile + `lovable-tagger` + unused `recharts`/`lodash` + unused `zod`/`@tailwindcss/typography` |
| **After Phase 1A Lockfile Regen** (`af3134b`) | **7** | **0** | **3** | **4** | **0** | **19 vulnerabilities eliminated** (including critical `cross-spawn` and 14 high CVEs) via clean public lockfile + removing `lovable-tagger` |
| **After Phase 1B Security + Cleanup** (`d058994` / `88e6a9d`) | **4** | **0** | **2** | **2** | **0** | Removed proven-unused vulnerable `@tailwindcss/typography` (2 mod) & `zod` (1 high); hardened Vite dev server host binding |
| **After Phase 1B Automated Tests** (`0739e39`) | **4** | **0** | **2** | **2** | **0** | **0 new CVEs introduced** (avoided `vitest@2`'s critical `tinypool` CVEs by using Node 22 built-in `node:test` + existing `esbuild`) |

**Net Security Reduction:** **26 → 4 vulnerabilities (-84.6%)**, **1 → 0 Critical (-100%)**, **17 → 2 High (-88.2%)**.

---

## 2. Detailed Breakdown of All 26 Original Baseline Findings

### A. 22 Vulnerabilities Resolved in Phase 1A + Phase 1B (No `--force`)

| Package(s) | Baseline Severity | Root Cause & Resolution Method |
| :--- | :---: | :--- |
| `cross-spawn` (`7.0.0–7.1.0`) | **Critical** | Resolved via clean lockfile regeneration to patched version |
| `@remix-run/router` (`<=1.23.2`) | **High** | Updated `react-router-dom` within compatible v6 range (`6.26.2` → `6.30.6`) |
| `lodash` | **High** | Updated in Phase 1A lockfile regen, then completely eliminated in Phase 1B by removing unused `recharts` |
| `rollup` (`4.0.0–4.58.0`) | **High** | Resolved via clean lockfile regeneration |
| `postcss` (`<=8.5.22`) | **High** | Updated to `postcss@8.5.34` |
| `source-map-js` (`1.0.0–1.2.1`) | **High** | Resolved via clean lockfile regeneration |
| `brace-expansion` (3 nested copies) | **High** | Resolved via clean lockfile regeneration |
| `minimatch` (3 nested copies) | **High** | Resolved via clean lockfile regeneration |
| `picomatch` (`<=2.3.1`) | **High** | Resolved via clean lockfile regeneration |
| `nanoid` (`<=3.3.17`) | **High** | Resolved via clean lockfile regeneration |
| `browserslist` (`<=4.28.6`) | **High** | Resolved via clean lockfile regeneration |
| `zod` (`<4.6.6`) | **High** | Proven `0` imports across entire codebase — removed in Commit `d058994` (patched `zod@4.6.7+` will be installed cleanly when schemas/forms are added in Phase 2/3) |
| `postcss-selector-parser` / `@tailwindcss/typography` | **Moderate** | Proven `0` imports and `0` `prose` usages — removed in Commit `d058994` |
| `@eslint/plugin-kit`, `@humanfs/node`, `ajv`, `yaml` | **Moderate / Low** | Resolved via clean lockfile regeneration (`eslint@9.39.5`, `typescript-eslint@8.75.0`) |

### B. 4 Remaining Advisories (2 Root Packages Requiring Major-Version Decisions)

| Package & Version | Advisory Count & Severity | Advisories | Production Exposure Assessment | Mitigation Applied Now | Recommended Path (Requires Your Approval) |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **`vite@5.4.21`** + **`esbuild@0.21.5`** | 2 findings (`1` high, `1` moderate) | `esbuild <=0.24.2` (`GHSA-67mh-4wv8-2f99`), Vite `<=6.4.3` dev-server/middleware/`launch-editor` advisories. Fix requires `vite@8.4.1` (major jump). | **Zero production runtime exposure.** Static `dist/` builds do not ship Vite or esbuild. All advisories apply strictly to the local development server. | Changed `vite.config.ts` `server.host` from `"::"` (all LAN interfaces) to **`"127.0.0.1"`** (localhost-only). | **Accept residual dev-only risk** while honoring your decision to keep Vite 5, OR schedule a planned Vite 5 → Vite 6/7/8 upgrade in a future milestone. |
| **`react-router-dom@6.30.6`** + **`react-router@6.30.6`** | 2 findings (`1` high, `1` moderate) | `GHSA-wrjc-x8rr-h8h6` (backslash open redirect), `GHSA-337j-9hxr-rhxg` (SSR `deserializeErrors`), `GHSA-7m2v-44vx-v55w` (tab char in `redirect()`), `GHSA-x8j4-g9rr-8j87` (trailing-slash ReDoS in `matchPath`). Fix requires `react-router-dom@7.18.7` (major jump). | **Low current exposure:** App uses client-side `<BrowserRouter>` only (no SSR hydration, no `redirect()`, and only hardcoded static `<Link to="/">` targets). | Updated to the final compatible v6 release (`6.30.6`). | **Recommended for Phase 2 approval:** Upgrade `react-router-dom` `6.30.6` → `7.18.7+` (fully compatible with React 18 and current `<BrowserRouter>`/`<Routes>`/`<Route>` APIs). |

---

## 3. Additional Application Security Hardening Completed

1. **Eliminated Unaudited Third-Party Script Execution:** Removed `https://cdn.gpteng.co/gptengineer.js` from `index.html`.
2. **Eliminated Private Registry Supply-Chain Dependency:** Removed `bun.lockb` containing `europe-west4-npm.pkg.dev/lovable-core-prod/sandbox-npm-cache/...`.
3. **Privacy-Enhanced Video Embeds:** Switched YouTube iframe embeds in `Videos.tsx` from `youtube.com` to `youtube-nocookie.com` with `referrerPolicy="strict-origin-when-cross-origin"`.
4. **Avoided Introducing Test Runner CVEs:** During Phase 1B, testing `vitest@2.1.9` revealed it introduced `2` new **critical** CVEs (`tinypool <=2.1.1`) + `2` moderate CVEs (`@vitest/mocker`), while patched `vitest@4.1.12+`/`5.x` require Vite `>=6`. Instead of adding critical CVEs or breaking Vite 5, we switched to Node 22's built-in `node:test` runner paired with the `esbuild` already installed by Vite (`0` new CVEs).
5. **Localhost-Only Dev Server:** Hardened `vite.config.ts` from `host: "::"` to `host: "127.0.0.1"`.
