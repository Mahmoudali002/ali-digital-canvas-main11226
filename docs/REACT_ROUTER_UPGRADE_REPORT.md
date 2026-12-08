# React Router Upgrade Report — v6.30.6 → v7.18.7

**Upgrade Date:** 2026-12-08  
**Branch:** `feat/phase2-architecture-i18n` (isolated upgrade commit)  
**Target Version:** `react-router-dom@7.18.7` (depends on `react-router@7.18.7`)  
**Mode Preserved:** Declarative Mode (`BrowserRouter`, `Routes`, `Route`, `Link`, `Navigate`, `Outlet`, `useParams`, `useNavigate`, `useLocation`) — **No Framework Mode, no SSR introduced.**

---

## 1. Compatibility & v6 → v7 Declarative Mode Migration Review

Per official React Router v6 → v7 upgrade guidance for Declarative Mode:

| Requirement | Verified Status | Details |
| :--- | :---: | :--- |
| React 18 Compatibility | **PASS** | `react-router-dom@7.18.7` declares `peerDependencies: { react: ">=18", "react-dom": ">=18" }`. |
| Vite 5 Compatibility | **PASS** | Remains on `vite@5.4.21` + `@vitejs/plugin-react-swc@3.11.0`; builds cleanly in `21.83s`. |
| Declarative Mode Preserved | **PASS** | No React Router Vite plugin, no `routes.ts` framework compiler, no SSR runtime added. |
| API Import Compatibility | **PASS** | `react-router-dom@7.18.7` re-exports all Declarative Mode primitives from `react-router@7.18.7`; existing imports continue working and v6 future-flag console warnings are eliminated. |
| No `--force` Used | **PASS** | Installed via explicit `npm install react-router-dom@7.18.7` with zero peer conflicts. |

---

## 2. Security Audit Analysis (All 4 Pre-Upgrade Advisories Accounted For)

Before this commit, `npm audit` reported **4 vulnerabilities** (`2` high, `2` moderate). Upgrading to `react-router-dom@7.18.7` resolved **2 of the 4** (both production runtime advisories) and leaves **2 dev-server-only advisories** tied to Vite 5:

| # | Package & Dependency Path | Severity | Pre-Upgrade Status | Post-Upgrade Status | Runtime Production Exposure |
| :-: | :--- | :---: | :--- | :--- | :--- |
| 1 | `react-router` (`6.0.0–7.18.2`) via `react-router-dom > react-router` | **High** | Vulnerable (`6.30.6`: `GHSA-wrjc-x8rr-h8h6`, `GHSA-337j-9hxr-rhxg`, `GHSA-7m2v-44vx-v55w`, `GHSA-x8j4-g9rr-8j87`) | **RESOLVED** (`react-router@7.18.7`) | **Eliminated** |
| 2 | `react-router-dom` (`6.0.0-alpha.0–7.17.0`) direct dependency | **Moderate** | Vulnerable (`6.30.6`, transitive via `react-router`) | **RESOLVED** (`react-router-dom@7.18.7`) | **Eliminated** |
| 3 | `vite` (`<=6.4.3`) direct `devDependency` (`vite@5.4.21`) | **High** | Open (`devDependency`; `launch-editor` Windows advisories, `server.fs.deny`, custom middleware) | **Open (Dev-Only)** — fix requires `vite@8.4.1` (breaking major jump; Vite 5 retained by policy) | **None in production.** Vite is a build/dev tool and is never bundled into `dist/`. Local dev server hardened to `host: "127.0.0.1"`. |
| 4 | `esbuild` (`<=0.24.2`) via `vite > esbuild@0.21.5` | **Moderate** | Open (`GHSA-67mh-4wv8-2f99` — dev server CORS read) | **Open (Dev-Only)** — fix requires `vite@8.4.1` | **None in production.** `esbuild` is never shipped in `dist/`. Local dev server bound strictly to `127.0.0.1`. |

**Net Security Result:** **`0` production runtime vulnerabilities** across all shipped client dependencies; `2` dev-only `devDependency` advisories documented and mitigated by localhost-only dev server binding.

---

## 3. Routing & Deep-Link Fallback Verification

### Automated Verification (`src/test/router-v7.test.tsx`)
- **Nested routes & dynamic parameters (`/:locale/projects/:slug`):** Direct load of `/ar/projects/mobile-magic` resolves `locale = "ar"` and `slug = "mobile-magic"`.
- **Browser back / forward history navigation:** Clicking links from `/en/projects` → `/en/projects/mobile-magic`, invoking `navigate(-1)` → returns to `/en/projects`, invoking `navigate(1)` → returns to `/en/projects/mobile-magic`.
- **Unknown routes & 404 recovery:** Direct access to `/does/not/exist` renders `NotFound` (`404`) and clicking `"Back to home"` navigates cleanly to `/`.

### Live Production Preview Deep-Link Fallback (`vite preview --host 127.0.0.1 --port 4174`)
| Requested Path | HTTP Status | Content-Type | Bytes | Verification |
| :--- | :---: | :--- | :---: | :--- |
| `/` | `200` | `text/html` | `1,217` | Root SPA entry |
| `/en/projects` | `200` | `text/html` | `1,217` | Deep link falls back to `index.html` |
| `/ar/projects/mobile-magic` | `200` | `text/html` | `1,217` | Nested parameterized deep link falls back to `index.html` |
| `/unknown-route` | `200` | `text/html` | `1,217` | Unknown route falls back to `index.html` → React Router renders `404` |
| `/images/portrait/mahmoud-about.jpg` | `200` | `image/jpeg` | `606,629` | Static binary asset served directly (not intercepted by SPA fallback) |

> **Hosting Portability Note:** When deploying `dist/` to a static host in a future release, configure SPA fallback rewrite (`/* -> /index.html 200` on Cloudflare Pages/Netlify, `rewrites` in `vercel.json`, or `try_files $uri $uri/ /index.html;` in Nginx) so direct refreshes on `/en/projects/:slug` or `/ar/about` serve `index.html` while existing static assets under `/assets/*` and `/images/*` serve directly.

---

## 4. Full Command Gate Results

| Command | Exit Code | Key Output |
| :--- | :---: | :--- |
| `npm ci --maxsockets=1` | `0` | Installed `372` packages deterministically in `53s` |
| `npm run typecheck` | `0` | `0` TypeScript strict errors |
| `npm run lint` | `0` | `0` ESLint errors, `0` warnings |
| `npm test` | `0` | **`16 / 16` tests passing** (`5` suites, including `router-v7.test.tsx`; `0` v6 future-flag warnings) |
| `npm run build` | `0` | `1,682` modules built (`index.css`: `42.45 kB`, `index.js`: `344.65 kB` / `107.60 kB` gzip) |
| `npm audit` | `1` *(expected)* | `2` dev-only vulnerabilities (`vite@5.4.21` high, `esbuild@0.21.5` moderate); `0` production CVEs |
