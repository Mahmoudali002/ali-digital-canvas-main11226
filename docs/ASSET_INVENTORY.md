# Asset Inventory & Media Forensics

**Audit Date:** 2026-12-08  
**Scope:** Every local binary/SVG asset, metadata pointer, and external image/thumbnail URL referenced across `ali-digital-canvas-main1`.

> **Critical Policy Check:** No existing images have been moved or deleted during this audit. No portrait has been silently substituted.

---

## 1. Profile Image Dependency Forensics (`mahmoud-about.jpg`)

### Current Runtime Failure
- `src/lib/portfolio-data.ts` (lines 1 & 17) imports `src/assets/mahmoud-about.jpg.asset.json` and binds:
  ```ts
  PERSONAL.avatar = "/__l5e/assets-v1/76f8813f-64ef-4164-a58b-7171f67ef13f/mahmoud-about.jpg";
  ```
- `src/components/portfolio/About.tsx` (line 19) renders `<img src={PERSONAL.avatar} alt="Portrait of Mahmoud Ali" />`.
- **Failure Mode:** The `/__l5e/assets-v1/...` route only exists on Lovable's internal Cloudflare R2 reverse proxy (`r2_key: a/v1/1f226124-cd8c-4ac7-ae6b-cd4f4d931bca/...`). On any independent host (Vercel, Cloudflare Pages, Netlify, VPS, or local `vite preview`), this request returns **HTTP 404** and displays a broken image icon in the About section.

### Critical Audit Discovery: Original Image Located at Repository Root
Inspection of the repository root uncovered `./mahmoud-about.jpg` (timestamp `2026-12-08 05:00:26`), which matches the Lovable manifest metadata **byte-for-byte**:

| Attribute | `src/assets/mahmoud-about.jpg.asset.json` | Root File `./mahmoud-about.jpg` | Match? |
| :--- | :--- | :--- | :---: |
| Filename | `mahmoud-about.jpg` | `mahmoud-about.jpg` | Exact |
| File Size | `606629` bytes | `606629` bytes | **Exact (100%)** |
| MIME / Format | `image/jpeg` | JPEG (`24bppRgb`) | Exact |
| Dimensions | *(not recorded in JSON)* | `896 × 1200 px` (3:4 portrait) | Verified |
| SHA-256 (first 16 hex) | *(not recorded in JSON)* | `0B060C955D1C1D34` | Recorded |

**Visual Inspection of `./mahmoud-about.jpg`:** High-resolution portrait of Mahmoud Ali smiling, wearing purple-framed glasses, navy blue suit, burgundy tie and pocket square, arms crossed, standing in front of floor-to-ceiling office windows overlooking a sunset city skyline (Empire State Building on the left).

**Required Owner Action Before Execution:**
1. Confirm that `./mahmoud-about.jpg` at the repository root is the approved primary portrait for the `About` (and optionally `Hero`) section.
2. Confirm whether `public/lovable-uploads/404d7c76-4e3a-4b7f-b363-9a4756373546.png` (alternate serious portrait of Mahmoud Ali without glasses) should be retained in `src/assets/images/portrait/` for secondary use or archived.
3. Once approved, migrate `./mahmoud-about.jpg` into `src/assets/images/portrait/mahmoud-about.jpg`, generate responsive WebP/AVIF derivatives, switch `portfolio-data.ts` to a Vite static ES import, and remove `src/assets/mahmoud-about.jpg.asset.json` so `/__l5e/assets-v1/` is permanently eliminated.

---

## 2. Complete Local Asset Inventory

| Current Path | Dimensions | Format | Size | SHA-256 Prefix | Code References | Visual Purpose & Findings | Target Disposition (Post-Approval) |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- | :--- |
| `./mahmoud-about.jpg` | `896 × 1200` | JPEG (24-bit) | `606,629 B` (592 KB) | `0B060C955D1C1D34` | **0** (unlinked; JSON proxy used instead) | Primary smiling portrait of Mahmoud Ali (glasses, navy suit, burgundy tie, sunset skyline). Exact byte-size match for `mahmoud-about.jpg.asset.json`. | Move to `src/assets/images/portrait/mahmoud-about.jpg`, optimize to WebP (`~80–120 KB`) + JPEG fallback, import via ES module. |
| `src/assets/mahmoud-about.jpg.asset.json` | N/A | JSON | `392 B` | — | **1** (`src/lib/portfolio-data.ts:1`) | Lovable R2 asset manifest pointing to broken `/__l5e/assets-v1/...` URL. | **Delete** after switching import to local portrait image. |
| `public/lovable-uploads/404d7c76-4e3a-4b7f-b363-9a4756373546.png` | `768 × 1024` | PNG (32-bit ARGB) | `625,569 B` (611 KB) | `F7925C3D7718FF11` | **0** (shipped unused to `dist/`) | Alternate portrait of Mahmoud Ali (no glasses, serious expression, navy suit, dark plum tie, white pocket square, sunset skyline). | Preserve outside `public/lovable-uploads/` (e.g., `src/assets/images/portrait/mahmoud-portrait-alt.png`) or archive if unused. |
| `public/lovable-uploads/b492fd2f-bf72-4eb8-952e-a619a2158d87.png` | `768 × 1024` | PNG (32-bit ARGB) | `625,569 B` (611 KB) | `F7925C3D7718FF11` | **0** (shipped unused to `dist/`) | **Byte-for-byte duplicate** of `404d7c76-4e3a-4b7f-b363-9a4756373546.png` (identical SHA-256). Wastes 611 KB in `dist/`. | **Delete duplicate** after verifying single preserved copy. |
| `public/lovable-uploads/e0fb95c5-2109-4682-b0ad-50ee2592f2e5.png` | `1408 × 768` | PNG (24-bit RGB) | `1,466,437 B` (1.40 MB) | `A9B54AB3966CB6FC` | **0** (shipped unused to `dist/`) | Stylized 3D pastel beach-pier scene: floating balloon house, 3 miniature characters, wrapped gift boxes on wooden pier, Ferris wheel & turquoise sea. Appears to be an original AI-generated creative artwork/campaign visual. | Preserve & migrate to `src/assets/images/creative/` (convert to WebP `< 180 KB` if displayed in Creative showcase; confirm project attribution with owner). |
| `public/favicon.ico` | `16 × 16` | ICO (32-bit) | `1,150 B` | — | Implicit (`<link>` missing in `index.html`) | Legacy single-resolution 16×16 favicon; no explicit `<link rel="icon">` in `index.html`, no SVG/PNG/Apple Touch Icon/manifest. | Replace with full modern icon suite (`favicon.svg`, `favicon-32x32.png`, `apple-touch-icon.png`, `site.webmanifest`) matching Mahmoud Ali brand monogram. |
| `public/placeholder.svg` | `1200 × 1200` | SVG | `3,253 B` | — | **0** (shipped unused to `dist/`) | Default Lovable/shadcn generic grey image placeholder. | **Delete** during cleanup. |
| `public/robots.txt` | N/A | Text | `160 B` | — | Crawler standard | Allows all crawlers; missing `Sitemap:` directive. | Keep and add `Sitemap:` URL once production domain is finalized. |

**Build Bloat Impact:** The 3 unreferenced PNGs in `public/lovable-uploads/` account for **2,717,575 bytes (2.59 MB — 76.1%)** of the entire `3.41 MB` production `dist/` output, even though zero lines of code reference them.

---

## 3. External Image & Media References

### 3.1 Lovable Social Preview Images (`index.html`)
| Tag | Current URL | Issue | Replacement Plan |
| :--- | :--- | :--- | :--- |
| `meta[property="og:image"]` | `https://lovable.dev/opengraph-image-p98pqg.png` | Displays Lovable branding when portfolio URL is shared on LinkedIn, X, WhatsApp, or Slack. | Design custom `1200 × 630 px` portfolio OG card in `public/og/og-en.png` (and `og-ar.png` for Arabic). |
| `meta[name="twitter:image"]` | `https://lovable.dev/opengraph-image-p98pqg.png` | Same Lovable branding leak on X/Twitter cards. | Point to self-hosted `/og/og-en.png`. |

### 3.2 Unsplash Placeholder Images (`src/lib/portfolio-data.ts`)
Helper at line 113:
```ts
const img = (seed: string) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&q=80&w=1200`;
```
Total references: **25 occurrences** (19 project cards + 6 video fallback thumbnails), using **22 unique Unsplash photo IDs**, with **3 duplicated photo IDs**:

| # | Unsplash Photo ID | Used In (Line) | Duplicate? | Issue |
| :-: | :--- | :--- | :---: | :--- |
| 1 | `photo-1620712943543-bcc4688e7485` | `Video Generation with Vision AI` (L124) & `Content Strategist Agent [AI Agents]` (L179) | **YES (2×)** | Generic AI stock art duplicated across two projects. |
| 2 | `photo-1677442136019-21780ecad995` | `Content Strategist Agent [AI Apps]` (L133) | No | Generic AI stock art. |
| 3 | `photo-1526374965328-7f61d4dc18c5` | `CaptionCraft AI` (L142) | No | Matrix-style green code stock photo. |
| 4 | `photo-1516110833967-0b5716ca1387` | `PromptPack` (L151) | No | Generic stock photo. |
| 5 | `photo-1493119508027-2b584f234d6c` | `AI Video Script Generator` (L160) & Video `Tech Launch Campaign` (L318) | **YES (2×)** | Generic stock photo reused across Projects & Videos. |
| 6 | `photo-1454165804606-c3d57bc86b40` | `Smart Proposal Builder` (L169) | No | Generic business desk stock photo. |
| 7 | `photo-1618005182384-a83a8bd57fbe` | `Brand Assistant` (L188) | No | Abstract 3D gradient stock photo. |
| 8 | `photo-1551288049-bebda4e38f71` | `Workflow Builder` (L197) & Video `Brand Development Process` (L312) | **YES (2×)** | Generic analytics dashboard stock photo reused twice. |
| 9 | `photo-1516321318423-f06f85e504b3` | `Research Assistant` (L206) | No | Generic laptop stock photo. |
| 10 | `photo-1450101499163-c8848c66ca85` | `Proposal Generator` (L215) | No | Generic signing document stock photo. |
| 11 | `photo-1560518883-ce09059eeffa` | `RentalMarks` (L223) | No | Generic real estate keys stock photo (not real branding). |
| 12 | `photo-1611974789855-9c2a0a7236a3` | `Forex Shark` (L231) | No | Generic stock trading chart (not real brand kit). |
| 13 | `photo-1460925895917-afdab827c52f` | `Ad-Master` (L239) | No | Generic marketing laptop photo. |
| 14 | `photo-1524504388940-b1c1722653e1` | `Al-Rayan` (L247) | No | Generic portrait stock photo (unrelated to heritage brand system). |
| 15 | `photo-1540555700478-4be289fbecef` | `Relax` (L255) | No | Generic spa stock photo. |
| 16 | `photo-1618556450994-a6a128ef0d9d` | `Al-Qadi` (L263) | No | Generic abstract render. |
| 17 | `photo-1520975916090-3105956dac38` | `Hearty` (L271) | No | Generic fashion stock photo. |
| 18 | `photo-1522337360788-8b13dee7a37e` | `Panda Beauty` (L279) | No | Generic beauty stock photo. |
| 19 | `photo-1618508050798-866938a1d870` | Video `AI for Creative Professionals` fallback (L306) | No | Unsplash fallback only. |
| 20 | `photo-1554118811-1e0d58224f24` | Video `Future of AI in Marketing` fallback (L324) | No | Unsplash fallback only. |
| 21 | `photo-1545235617-9465d2a55698` | Video `AI Short — Design Process` fallback (L330) | No | Unsplash fallback only. |
| 22 | `photo-1540959733332-eab4deabeeaf` | Video `AI Short — Brand Reveal` fallback (L336) | No | Unsplash fallback only. |

**Risks of External Unsplash Hotlinking:**
- Misleads visitors/recruiters (stock photos masquerading as finished Creative AI campaigns and SaaS UIs).
- Third-party hotlink reliability, rate limits, and unpredictable latency/bandwidth (~1200px full-res requests on mobile).
- Unnecessary external DNS/TLS connections (`images.unsplash.com`) hurting Core Web Vitals (LCP/INP).

### 3.3 YouTube Thumbnails (`src/components/portfolio/Videos.tsx`)
- Dynamically constructs `https://i.ytimg.com/vi/${id}/hqdefault.jpg` for 6 video IDs: `9jLoij3DZXQ`, `LKXknw-pTTM`, `fZUSpuskDxM`, `C_jE0FHW6ZQ`, `Huug1df6Xq8`, `YDLYVIZwk4M`.
- **Issue:** `hqdefault.jpg` is 4:3 with black horizontal bars; Shorts IDs are vertical 9:16. Prefer verified local WebP posters or `sddefault.jpg`/`maxresdefault.jpg` with clean local fallback.

### 3.4 Bundled Font Assets (`@fontsource`)
- Currently emits **32 font files (378.8 KB total)** into `dist/assets/`:
  - Imports `@fontsource/space-grotesk` weights `300`, `500`, `600`, `700` (weight `300` is unused) and `@fontsource/dm-sans` weights `400`, `500`.
  - Ships legacy `.woff` alongside `.woff2`, plus `vietnamese` and `latin-ext` subsets unused by English/Arabic content.
- **Optimization Plan:** Restrict imports to Latin `.woff2` subsets (and add self-hosted Arabic WOFF2 such as `@fontsource-variable/ibm-plex-sans-arabic` or `@fontsource-variable/cairo` when implementing Arabic localization), cutting font payload by >65%.

---

## 4. Target Independent Local Asset Structure (Portfolio 2027)

```text
src/assets/
├── images/
│   ├── portrait/
│   │   ├── mahmoud-about.jpg          # Migrated original (896x1200) + .webp derivative
│   │   └── mahmoud-portrait-alt.png   # Preserved alternate from lovable-uploads (optional)
│   ├── projects/
│   │   └── <project-slug>/
│   │       ├── cover.webp             # Real UI screenshot / architecture cover (16:10)
│   │       └── gallery-01.webp        # Case study screenshots
│   ├── creative/
│   │   ├── pastel-pier-3d.webp        # Migrated & optimized e0fb95c5-...png (pending attribution)
│   │   └── <campaign-slug>/           # Real Behance / AI campaign renders
│   └── videos/
│       └── <video-id>-poster.webp     # Optional crisp local video posters
public/
├── downloads/
│   ├── Mahmoud-Ali-CV-EN.pdf          # Local self-hosted resume (replaces fragile Drive link)
│   └── Mahmoud-Ali-CV-AR.pdf          # Optional Arabic resume
├── og/
│   ├── og-en.png                      # 1200x630 English Open Graph / Twitter image
│   └── og-ar.png                      # 1200x630 Arabic Open Graph / Twitter image
├── favicon.svg
├── favicon-32x32.png
├── apple-touch-icon.png
├── site.webmanifest
└── robots.txt
```

### Asset Replacement & Optimization Checklist
- [ ] Confirm `./mahmoud-about.jpg` as primary portrait and decide disposition of `404d7c76-...png` and `e0fb95c5-...png`.
- [ ] Collect real UI screenshots / architecture diagrams for every **Verified** AI Application and AI Agent project.
- [ ] Collect original campaign artwork / Behance cover exports for every **Verified** Creative AI project.
- [ ] Convert raster portfolio assets to `.webp` (and `.avif` where beneficial) with explicit `width` and `height` attributes on every `<img>` to guarantee zero Cumulative Layout Shift (`CLS = 0`).
- [ ] Remove all 25 Unsplash URLs and zero out `public/lovable-uploads/` once replacements are in place.
