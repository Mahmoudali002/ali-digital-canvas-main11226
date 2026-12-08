# Portfolio Data Integrity Audit

**Audited Files:**
- `src/lib/portfolio-data.ts` (lines 1–369)
- `src/components/portfolio/OpenSource.tsx` (lines 5–10, 45–55 — hardcoded outside `portfolio-data.ts`)
- `src/components/portfolio/About.tsx` (lines 5–10, 32 — hardcoded bio & pillars)

**Audit Standard:** Zero-fabrication credibility rule. No metric, star count, fork count, testimonial, certification, tech stack claim, or project link may be published on Portfolio 2027 without verifiable proof or explicit owner confirmation. **No replacement content has been invented in this audit.**

---

## 1. Classification Scale

Every record is classified into one of five required categories:

1. **Verified** — Authentic, provable via direct inspectable artifact/link in the repository or independently verifiable deliverable.
2. **Requires verification** — Plausible real work or personal detail, but missing a direct repo URL, live deployment URL, Behance project slug, screenshot, or credential verification link.
3. **Prototype** — Appears to describe an experimental tool/utility/agent build that may exist locally or partially; requires owner confirmation of scope and status before listing (and must be labeled transparently if incomplete).
4. **Concept only** — Description reads like an aspirational product pitch with generic placeholder copy, generic or missing links, stock imagery, and no verifiable artifact.
5. **Remove from public presentation** — Duplicate record, fabricated metric/chart, anonymous unverified quote, or dead placeholder that actively harms professional credibility.

---

## 2. Project Records Audit (`PROJECTS` — 19 Entries in `src/lib/portfolio-data.ts`)

### Summary Statistics
- **Total records in `PROJECTS`:** 19 (6 `AI Applications`, 5 `AI Agents`, 8 `Creative AI`)
- **Verified:** 0 (none have a direct project repo URL, live demo URL, specific Behance project URL, or real project screenshot)
- **Requires verification:** 8 (all 8 Creative AI brand names — likely real Behance/client campaigns, but all use Unsplash stock photos and link only to generic `behance.net/mahmoudali002`)
- **Prototype:** 5 (concrete tool/agent names likely tied to experiments, but unverified stacks/links)
- **Concept only:** 4 (generic product concepts with `#` demo links or generic GitHub profile links and stock imagery)
- **Remove from public presentation:** 2 (1 exact duplicate title + 1 near-duplicate overlapping proposal tool)

### Detailed Record-by-Record Table

| # | Title | Category | Current Stack | Current Links | Image Source | Red Flags Identified | Classification |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Video Generation with Vision AI** | AI Applications | Vision AI, Runway, Node.js, React | `github: profile` (generic), `demo: "#"` | Unsplash (`photo-1620712943543...`, **duplicated** in #7) | Dead `demo: "#"` opens new blank tab; generic GitHub profile URL; stock image; unverified stack. | **Prototype** *(requires repo/video proof)* |
| 2 | **Content Strategist Agent** | AI Applications | GPT, LangChain, Next.js | `github: profile` (generic) | Unsplash (`photo-1677442136019...`) | **Duplicated in #7** under `AI Agents` with a conflicting stack (`GPT/LangChain/Next.js` vs `LangChain/Gemini`); generic GitHub link; also appears in `OpenSource.tsx` with fake 96 stars/14 forks. | **Prototype** *(consolidate into single record if real; confirm actual stack & repo URL)* |
| 3 | **CaptionCraft AI** | AI Applications | Gemini, React, Tailwind | `demo: "#"` | Unsplash (`photo-1526374965328...`) | Dead `demo: "#"`; no GitHub link here yet `OpenSource.tsx` claims `captioncraft-ai` repo with 74 stars/9 forks; stock image. | **Prototype** *(requires repo or live demo URL)* |
| 4 | **PromptPack** | AI Applications | Next.js, Supabase, GPT | `github: profile` (generic) | Unsplash (`photo-1516110833967...`) | Generic GitHub profile link; `OpenSource.tsx` claims `prompt-pack` has 128 stars/22 forks; stock image; unverified Supabase/Next.js stack. | **Prototype** *(requires repo or live demo URL)* |
| 5 | **AI Video Script Generator** | AI Applications | Claude, Node.js | `demo: "#"` | Unsplash (`photo-1493119508027...`, **duplicated** in Video #3) | Dead `demo: "#"`; no repo link; description reads like a proposed product feature; stock image duplicated in Videos. | **Concept only** |
| 6 | **Smart Proposal Builder** | AI Applications | GPT, React, PostgreSQL | `github: profile` (generic) | Unsplash (`photo-1454165804606...`) | Near-duplicate of #11 (`Proposal Generator`); generic GitHub profile link; `OpenSource.tsx` claims 61 stars/7 forks; unverified PostgreSQL stack. | **Prototype** *(confirm if real & merge with #11)* |
| 7 | **Content Strategist Agent** *(Duplicate)* | AI Agents | LangChain, Gemini | `github: profile` (generic) | Unsplash (`photo-1620712943543...`, **duplicated** from #1) | **Exact duplicate title** of #2 (`AI Applications`) with contradictory tech stack and reused Unsplash photo. | **Remove from public presentation** *(duplicate of #2)* |
| 8 | **Brand Assistant** | AI Agents | GPT, Vector DB | `demo: "#"` | Unsplash (`photo-1618005182384...`) | Dead `demo: "#"`; vague stack (`"Vector DB"` unnamed); generic product pitch copy; stock image. | **Concept only** |
| 9 | **Workflow Builder** | AI Agents | Next.js, LangChain | `github: profile` (generic) | Unsplash (`photo-1551288049...`, **duplicated** in Video #2) | Generic GitHub profile link; sweeping no-code drag-and-drop builder claim with no repo/demo proof; duplicated stock image. | **Concept only** |
| 10 | **Research Assistant** | AI Agents | Claude, Playwright | `github: profile` (generic) | Unsplash (`photo-1516321318423...`) | Generic GitHub profile link; generic web-research agent pitch; stock image. | **Concept only** |
| 11 | **Proposal Generator** | AI Agents | GPT, Node.js | *(none — `links` omitted)* | Unsplash (`photo-1450101499163...`) | **Near-duplicate** of #6 (`Smart Proposal Builder`); zero links (renders misleading dead `View ↗` text); stock image. | **Remove from public presentation** *(consolidate into #6 if real, else remove)* |
| 12 | **RentalMarks** | Creative AI | Midjourney, Illustrator | `behance: profile` (generic) | Unsplash (`photo-1560518883...`) | Specific brand name suggests real client/Behance work, but image is stock house keys and URL is generic Behance profile. | **Requires verification** *(needs real artwork + project Behance URL)* |
| 13 | **Forex Shark** | Creative AI | Flux, After Effects | `behance: profile` (generic) | Unsplash (`photo-1611974789855...`) | Specific brand name, but image is stock trading chart and URL is generic Behance profile. | **Requires verification** *(needs real artwork + project Behance URL)* |
| 14 | **Ad-Master** | Creative AI | Midjourney, CapCut | `behance: profile` (generic) | Unsplash (`photo-1460925895917...`) | Generic Behance profile URL and stock photo. | **Requires verification** *(needs real campaign visuals + direct URL)* |
| 15 | **Al-Rayan** | Creative AI | Midjourney, Illustrator | `behance: profile` (generic) | Unsplash (`photo-1524504388940...`) | Specific Arabic/regional brand name, but image is unrelated fashion portrait stock photo; generic Behance URL. | **Requires verification** *(needs real artwork + project Behance URL)* |
| 16 | **Relax** | Creative AI | Flux, Photoshop | `behance: profile` (generic) | Unsplash (`photo-1540555700478...`) | Stock spa image; generic Behance profile URL. | **Requires verification** *(needs real packaging visuals + direct URL)* |
| 17 | **Al-Qadi** | Creative AI | Midjourney, InDesign | `behance: profile` (generic) | Unsplash (`photo-1618556450994...`) | Specific brand name, stock abstract render, generic Behance profile URL. | **Requires verification** *(needs real editorial visuals + direct URL)* |
| 18 | **Hearty** | Creative AI | Midjourney, Figma | `behance: profile` (generic) | Unsplash (`photo-1520975916090...`) | Stock fashion photo; generic Behance profile URL. | **Requires verification** *(needs real brand assets + direct URL)* |
| 19 | **Panda Beauty** | Creative AI | Flux, Kling | `behance: profile` (generic) | Unsplash (`photo-1522337360788...`) | Stock beauty photo; generic Behance profile URL. | **Requires verification** *(needs real campaign visuals + direct URL)* |

> Note: `Behance.tsx` also renders the first 6 Creative AI records (#12–#17) a second time immediately below `Projects.tsx`, amplifying the duplicate stock imagery problem.

---

## 3. Open Source Repositories & Activity Heatmap Audit (`src/components/portfolio/OpenSource.tsx`)

| Item | Current Data | Issues Found | Classification |
| :--- | :--- | :--- | :--- |
| `prompt-pack` | `stars: 128`, `forks: 22`, link: `https://github.com/mahmoudali002` | Hardcoded star/fork numbers with no API source; links to generic profile rather than `/mahmoudali002/prompt-pack`. | **Remove from public presentation** *(until real public repo URL & live/verified metrics exist)* |
| `content-strategist-agent` | `stars: 96`, `forks: 14`, link: `https://github.com/mahmoudali002` | Hardcoded star/fork numbers; generic profile link. | **Remove from public presentation** *(until real public repo URL exists)* |
| `captioncraft-ai` | `stars: 74`, `forks: 9`, link: `https://github.com/mahmoudali002` | Hardcoded star/fork numbers; generic profile link. | **Remove from public presentation** *(until real public repo URL exists)* |
| `smart-proposal-builder` | `stars: 61`, `forks: 7`, link: `https://github.com/mahmoudali002` | Hardcoded star/fork numbers; generic profile link. | **Remove from public presentation** *(until real public repo URL exists)* |
| **"Contribution activity" Heatmap** (lines 45–56) | 364 static `<span>` cells generated via `Math.sin(i * 0.7)` | **100% synthetic mathematical wave masquerading as real GitHub commit history.** Severe credibility liability for technical recruiters. | **Remove from public presentation** *(mandatory removal)* |

---

## 4. Statistics Audit (`STATS` — `src/lib/portfolio-data.ts:29–35`)

Currently rendered **twice** (in `Hero.tsx` AND in `Stats.tsx` directly beneath it):

| Stat Claim | Issues Found | Classification |
| :--- | :--- | :--- |
| `20+ AI Projects` | No backing list of 20 verified projects (only 19 unverified entries in `PROJECTS`, including duplicates). | **Remove from public presentation** *(or replace only with auditable verified counts)* |
| `15+ Creative Campaigns` | Unverified claim (only 8 unverified Creative AI titles listed). | **Remove from public presentation** *(until evidenced)* |
| `10+ AI Applications` | Unverified claim (only 6 unverified entries listed, including concepts/duplicates). | **Remove from public presentation** *(until evidenced)* |
| `6+ AI Agents` | Unverified claim (only 5 listed, including a duplicate and near-duplicate). | **Remove from public presentation** *(until evidenced)* |
| `3+ Years with AI` | Plausible experience timeframe, but requires owner confirmation of start date / career timeline. | **Requires verification** |

---

## 5. Testimonials Audit (`TESTIMONIALS` — `src/lib/portfolio-data.ts:340–359`)

| # | Quoted Attribution | Quote Summary | Issues Found | Classification |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `"Product Lead"` — `"SaaS Startup"` | "Mahmoud turned our fuzzy AI ambitions into a shipping product in weeks..." | Anonymous generic title + generic company type; zero person name, organization, link, or documented permission. Reads as AI-generated placeholder copy. | **Remove from public presentation** |
| 2 | `"Marketing Director"` — `"E-commerce Brand"` | "His AI video pipeline replaced a full agency retainer..." | Anonymous generic title + generic company type; no proof or consent. | **Remove from public presentation** |
| 3 | `"Head of Growth"` — `"AI Consultancy"` | "Prompt systems that actually generalize..." | Anonymous generic title + generic company type; no proof or consent. | **Remove from public presentation** |

---

## 6. Certifications Audit (`CERTIFICATIONS` — `src/lib/portfolio-data.ts:294–299`)

Note: `Certifications.tsx` displays the heading **"Continuous learning, verified."** without a single verification URL or credential ID.

| # | Title | Organization | Year | Issues Found | Classification |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | Generative AI Professional (OCI 2024) | Oracle | 2024 | Missing Oracle CertView / Credly verification URL & credential ID. | **Requires verification** |
| 2 | Microsoft Certified: AI Fundamentals | Microsoft | 2024 | Missing Microsoft Learn transcript / Credly verification URL (AI-900). | **Requires verification** |
| 3 | Microsoft Certified: Azure Fundamentals | Microsoft | 2023 | Missing Microsoft Learn transcript / Credly verification URL (AZ-900). | **Requires verification** |
| 4 | Prompt Engineering — DeepLearning.AI | DeepLearning.AI | 2023 | Missing exact course title (e.g., *ChatGPT Prompt Engineering for Developers*) and completion link/certificate URL. | **Requires verification** |

---

## 7. Videos Audit (`VIDEOS` — `src/lib/portfolio-data.ts:301–338`)

Unlike projects, all 6 video entries contain **specific 11-character YouTube video IDs**, making them the most concrete external media items in `portfolio-data.ts`. However, they still require owner verification (ownership/role, exact video titles, public availability, and clean thumbnails without Unsplash fallbacks):

| # | Listed Title | Type | YouTube URL / Video ID | Issues Found | Classification |
| :-: | :--- | :--- | :--- | :--- | :--- |
| 1 | AI for Creative Professionals | Podcast | `watch?v=9jLoij3DZXQ` | Specific ID present; confirm title, role (host/guest/creator), public embed permission, and Unsplash fallback removal. | **Requires verification** |
| 2 | Brand Development Process | YouTube | `watch?v=LKXknw-pTTM` | Specific ID present; Unsplash fallback duplicates `Workflow Builder`. | **Requires verification** |
| 3 | Tech Launch Campaign | Marketing | `watch?v=fZUSpuskDxM` | Specific ID present; Unsplash fallback duplicates `AI Video Script Generator`. | **Requires verification** |
| 4 | Future of AI in Marketing | Podcast | `youtu.be/C_jE0FHW6ZQ?si=...` | Specific ID present; strip tracking parameter `?si=IOQpMn8M3pMRR9-N`. | **Requires verification** |
| 5 | AI Short — Design Process | Short | `shorts/Huug1df6Xq8?si=...` | Specific ID present; strip `?si=` tracking param; vertical 9:16 video forced into 16:9 iframe. | **Requires verification** |
| 6 | AI Short — Brand Reveal | Short | `shorts/YDLYVIZwk4M` | Specific ID present; vertical 9:16 video forced into 16:9 iframe. | **Requires verification** |

---

## 8. Personal Profile, Services & Tech Stack Audit (`PERSONAL`, `SOCIALS`, `SERVICES`, `TECH_STACK`)

| Section | Specific Items to Verify | Classification |
| :--- | :--- | :--- |
| `PERSONAL` | Name (`Mahmoud Ali`), Titles (`Generative AI Engineer`, `Prompt Engineer`, `Creative Technologist`), Location (`Cairo, Egypt`), Email (`mahmoudali002@gmail.com`), Phone (`+201064010060` — confirm if safe to publish publicly), Google Drive CV link (`1lWuOhNXDV5fWC67D9L5D_qc1VIBj8qBC` — verify current & replace with local PDF). | **Requires verification** |
| `SOCIALS` | Verify all 5 external profile URLs (`github.com/mahmoudali002`, `linkedin.com/in/mahmoudali002`, `youtube.com/@MahmoudAli-002`, `behance.net/mahmoudali002`, `instagram.com/mahmoudali002`) are active and intended for public client traffic. | **Requires verification** |
| `SERVICES` & `TECH_STACK` | Confirm every listed tool/framework (`Next.js`, `Python`, `PostgreSQL`, `Docker`, `Firebase`, `Supabase`, `LangChain`, `ComfyUI`, `Zapier`, `Make`, `n8n`, `Runway`, `Kling`, `Flux`, `Midjourney`) reflects genuine hands-on production competency rather than boilerplate keywords. | **Requires verification** |
