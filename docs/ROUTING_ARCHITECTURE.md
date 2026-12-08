# Multi-Page Routing & Canonical SEO Architecture

**Router:** `react-router-dom@7.18.7` in **Declarative Mode** (`BrowserRouter`, `Routes`, `Route`, `Navigate`, `Outlet`)  
**Route Configuration:** `src/App.tsx` (`AppRoutes` + `App`)

---

## 1. Canonical URL Strategy (Zero Duplicate SEO Pages)

Portfolio 2027 uses **explicit locale prefixes for all canonical URLs** (`/en/*` and `/ar/*`), with unprefixed paths normalized via `replace` redirects:

| Unprefixed Input Route | Redirect Target (Replace) | Canonical EN Route | Canonical AR Route | Page Component |
| :--- | :--- | :--- | :--- | :--- |
| `/` | `/${preferredLocale}/` | `/en/` | `/ar/` | `HomePage` |
| `/projects` | `/${preferredLocale}/projects` | `/en/projects` | `/ar/projects` | `ProjectsPage` |
| `/projects/:slug` | `/${preferredLocale}/projects/:slug` | `/en/projects/:slug` | `/ar/projects/:slug` | `ProjectDetailPage` |
| `/creative` | `/${preferredLocale}/creative` | `/en/creative` | `/ar/creative` | `CreativePage` |
| `/about` | `/${preferredLocale}/about` | `/en/about` | `/ar/about` | `AboutPage` |
| `/contact` | `/${preferredLocale}/contact` | `/en/contact` | `/ar/contact` | `ContactPage` |
| `/:invalidLocale/*` or `/:locale/unknown` | *(No redirect — renders 404)* | `404` (`NotFound`) | `404` (`NotFound`) | `NotFound` |

### Why Explicit `/en/` + `/ar/` Prefix Is Optimal
- Eliminates duplicate indexing between `/` and `/en/`.
- Makes `hreflang` pairing symmetric and deterministic on every route.
- Allows clean query/hash preservation across redirects (`LocaleRedirect`) and language switches (`swapLocaleInPath`).

---

## 2. Dynamic Per-Route SEO Metadata (`src/components/layout/SeoHead.tsx`)

Every page mounts `<SeoHead routeKey="..." />`, updating `<head>` dynamically on route and locale transitions:

- `document.title` — localized route title (plus case-study title override on `/projects/:slug`)
- `<meta name="description">` — localized route or case-study summary
- `<meta property="og:title">`, `og:description`, `og:type` (`website` | `article` | `profile`), `og:locale` (`en_US` | `ar_EG`)
- `<meta name="twitter:title">`, `twitter:description`
- `<link rel="canonical" href="${origin}/${locale}/...">`
- `<link rel="alternate" hreflang="en" href="${origin}/en/...">`
- `<link rel="alternate" hreflang="ar" href="${origin}/ar/...">`
- `<link rel="alternate" hreflang="x-default" href="${origin}/en/...">`

---

## 3. Hosting-Independent SPA Deep-Link Fallback

Direct browser refreshes on `/en/projects/mobile-magic` or `/ar/about` require the static host to rewrite non-file HTML routes to `/index.html` while serving real files (`/assets/*`, `/images/*`) directly. Verified locally via `vite preview` (`HTTP 200` on all 10 probed routes and static portrait). When a host is chosen in Phase 3/4, add the single host-appropriate rule:

- **Cloudflare Pages / Netlify:** `public/_redirects` → `/* /index.html 200`
- **Vercel:** `vercel.json` → `rewrites: [{ source: "/(.*)", destination: "/index.html" }]`
- **Nginx / Docker VPS:** `try_files $uri $uri/ /index.html;`
