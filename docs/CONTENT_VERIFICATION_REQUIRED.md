# Content Verification Required — Owner Sign-Off Checklist

**Purpose:** Before Portfolio 2027 goes into active development or public publication, every unverified item flagged in [PROJECT_DATA_AUDIT.md](PROJECT_DATA_AUDIT.md) requires Mahmoud Ali's explicit confirmation, evidence links, or removal approval.  
**Rule:** Any item left unverified will be **excluded from the public build** rather than published with placeholder copy, stock images, or generic links.

---

## 1. Profile Identity, Portrait & Resume

- [ ] **Primary Portrait (`./mahmoud-about.jpg`):** Confirm that the smiling portrait with purple-framed glasses (`896 × 1200 px`, `606,629 bytes`) currently at the repository root is the approved main portrait.
- [ ] **Alternate Portrait (`public/lovable-uploads/404d7c76-4e3a-4b7f-b363-9a4756373546.png`):** Confirm whether to keep as a secondary portrait (e.g., `/about` or Hero variant) or archive/remove. (Its byte-identical duplicate `b492fd2f-...png` is scheduled for deletion.)
- [ ] **Unattributed 3D Artwork (`public/lovable-uploads/e0fb95c5-2109-4682-b0ad-50ee2592f2e5.png`):** Identify which project/campaign this pastel balloon-house beach pier illustration belongs to, and whether it should be showcased in Creative AI.
- [ ] **Public Contact Information:** Confirm whether `+201064010060` should remain publicly visible on the website or be omitted in favor of the server-backed Contact form + `mahmoudali002@gmail.com`.
- [ ] **Resume / CV PDF:** Provide the latest authoritative PDF copy (English, plus Arabic if desired) to self-host under `public/downloads/` instead of relying solely on the Google Drive viewer link (`1lWuOhNXDV5fWC67D9L5D_qc1VIBj8qBC`).
- [ ] **Bio & Headline Alignment (EN + AR):** Confirm exact professional positioning for 2027 (e.g., *Generative AI Engineer & Creative Technologist*), location (`Cairo, Egypt`), and whether an Arabic bio translation should be prepared during Phase 2 or Phase 3.

---

## 2. Projects Verification Sheet (19 Existing Entries)

For each project below, please mark **Keep (Verified)**, **Keep as Prototype (Labeled)**, **Merge**, or **Remove**, and supply the missing proof artifacts (direct repo URL, live URL, Behance project URL, real screenshots, real stack, and real outcomes).

### A. AI Applications (6 entries)
| # | Current Title | Action (Keep / Prototype / Merge / Remove) | Actual GitHub Repo URL | Actual Live Demo URL | Verified Stack | Real Screenshots Provided? |
| :-: | :--- | :--- | :--- | :--- | :--- | :---: |
| 1 | Video Generation with Vision AI | `[ ]` | `https://github.com/...` | `https://...` | | `[ ]` |
| 2 | Content Strategist Agent *(also listed under AI Agents!)* | `[ ]` | `https://github.com/...` | `https://...` | | `[ ]` |
| 3 | CaptionCraft AI | `[ ]` | `https://github.com/...` | `https://...` | | `[ ]` |
| 4 | PromptPack | `[ ]` | `https://github.com/...` | `https://...` | | `[ ]` |
| 5 | AI Video Script Generator | `[ ]` | `https://github.com/...` | `https://...` | | `[ ]` |
| 6 | Smart Proposal Builder *(overlaps Proposal Generator)* | `[ ]` | `https://github.com/...` | `https://...` | | `[ ]` |

### B. AI Agents (5 entries)
| # | Current Title | Action (Keep / Prototype / Merge / Remove) | Actual GitHub Repo URL | Actual Live Demo URL | Verified Stack | Real Screenshots Provided? |
| :-: | :--- | :--- | :--- | :--- | :--- | :---: |
| 7 | Content Strategist Agent *(EXACT DUPLICATE of #2)* | `[Recommended: Remove]` | — | — | — | — |
| 8 | Brand Assistant | `[ ]` | `https://github.com/...` | `https://...` | | `[ ]` |
| 9 | Workflow Builder | `[ ]` | `https://github.com/...` | `https://...` | | `[ ]` |
| 10 | Research Assistant | `[ ]` | `https://github.com/...` | `https://...` | | `[ ]` |
| 11 | Proposal Generator *(NEAR-DUPLICATE of #6)* | `[Recommended: Merge/Remove]` | — | — | — | — |

### C. Creative AI / Behance Campaigns (8 entries)
| # | Brand / Campaign Name | Action (Keep / Remove) | Direct Behance Project URL | Real Role & Deliverables | Real Visual Assets Provided? |
| :-: | :--- | :--- | :--- | :--- | :---: |
| 12 | RentalMarks | `[ ]` | `https://www.behance.net/gallery/...` | | `[ ]` |
| 13 | Forex Shark | `[ ]` | `https://www.behance.net/gallery/...` | | `[ ]` |
| 14 | Ad-Master | `[ ]` | `https://www.behance.net/gallery/...` | | `[ ]` |
| 15 | Al-Rayan | `[ ]` | `https://www.behance.net/gallery/...` | | `[ ]` |
| 16 | Relax | `[ ]` | `https://www.behance.net/gallery/...` | | `[ ]` |
| 17 | Al-Qadi | `[ ]` | `https://www.behance.net/gallery/...` | | `[ ]` |
| 18 | Hearty | `[ ]` | `https://www.behance.net/gallery/...` | | `[ ]` |
| 19 | Panda Beauty | `[ ]` | `https://www.behance.net/gallery/...` | | `[ ]` |

### D. Additional New / Real Projects Missing From Current Site
If you have shipped production projects, client systems, or real GitHub repos not listed above, provide:
- Project name, year, client/context, problem solved, architecture/stack, your exact role, verifiable links, and 2–4 real screenshots/recordings for full Case Study pages (`/projects/:slug`).

---

## 3. Open Source Repositories (`OpenSource.tsx`)

- [ ] **Approve immediate removal of the synthetic sine-wave contribution heatmap** (`Math.sin(i * 0.7)`).
- [ ] **Approve removal of fabricated star/fork numbers** (`128/22`, `96/14`, `74/9`, `61/7`).
- [ ] **Provide actual public GitHub repository URLs** (if you want an Open Source section):
  - Repo 1: `https://github.com/mahmoudali002/...`
  - Repo 2: `https://github.com/mahmoudali002/...`
  - Repo 3: `https://github.com/mahmoudali002/...`
  - *(Option: Fetch real star/fork/language metadata cleanly via build-time GitHub REST API or omit numbers altogether if repos are private/new.)*

---

## 4. Statistics & Metrics (`STATS`)

- [ ] **Approve removing the duplicate stats display** (currently rendered twice in `Hero.tsx` and `Stats.tsx`).
- [ ] For each metric, either provide an auditable count or mark **Remove**:
  - `20+ AI Projects` → Verified count: `___` or `[ ] Remove`
  - `15+ Creative Campaigns` → Verified count: `___` or `[ ] Remove`
  - `10+ AI Applications` → Verified count: `___` or `[ ] Remove`
  - `6+ AI Agents` → Verified count: `___` or `[ ] Remove`
  - `3+ Years with AI` → Start year: `___` or `[ ] Remove`

---

## 5. Certifications (`CERTIFICATIONS`)

Provide official verification URLs (Credly / Oracle CertView / Microsoft Learn / DeepLearning.AI / Coursera) for every certification to be displayed publicly:

- [ ] **Oracle Generative AI Professional (OCI 2024)** — Verification URL & Issue Date: `________________`
- [ ] **Microsoft Certified: AI Fundamentals (AI-900)** — Verification URL & Issue Date: `________________`
- [ ] **Microsoft Certified: Azure Fundamentals (AZ-900)** — Verification URL & Issue Date: `________________`
- [ ] **Prompt Engineering — DeepLearning.AI** — Exact Course Name & Verification URL: `________________`
- [ ] **Any additional 2025–2026 certifications to add?** `________________`

---

## 6. Testimonials (`TESTIMONIALS`)

- [ ] **Approve removing all 3 anonymous placeholder quotes** (`Product Lead / SaaS Startup`, `Marketing Director / E-commerce Brand`, `Head of Growth / AI Consultancy`).
- [ ] If you want a Testimonials section in Portfolio 2027, provide for each real endorsement:
  1. Full name of client/colleague
  2. Job title and company name
  3. Exact verbatim quote
  4. Source link (LinkedIn recommendation, Upwork/Behance review, or written email permission confirming public display consent)

---

## 7. YouTube Videos (`VIDEOS`)

Confirm each video ID is public, embeddable, owned by or featuring Mahmoud Ali, and confirm exact display titles:

- [ ] `9jLoij3DZXQ` — Listed as *"AI for Creative Professionals"* (Podcast) — Confirm title & keep? `[ ] Yes / [ ] No`
- [ ] `LKXknw-pTTM` — Listed as *"Brand Development Process"* (YouTube) — Confirm title & keep? `[ ] Yes / [ ] No`
- [ ] `fZUSpuskDxM` — Listed as *"Tech Launch Campaign"* (Marketing) — Confirm title & keep? `[ ] Yes / [ ] No`
- [ ] `C_jE0FHW6ZQ` — Listed as *"Future of AI in Marketing"* (Podcast) — Confirm title & keep? `[ ] Yes / [ ] No`
- [ ] `Huug1df6Xq8` — Listed as *"AI Short — Design Process"* (Short) — Confirm title & render in 9:16 Shorts layout? `[ ] Yes / [ ] No`
- [ ] `YDLYVIZwk4M` — Listed as *"AI Short — Brand Reveal"* (Short) — Confirm title & render in 9:16 Shorts layout? `[ ] Yes / [ ] No`

---

## 8. Technical Stack & Services Confirmation

- [ ] Review `SERVICES` (6 offerings) and `TECH_STACK` (5 groups: AI & Models, Generative Media, Frontend, Backend, Cloud & DevOps) in `src/lib/portfolio-data.ts` and confirm which items should be **kept**, **updated for 2027**, or **removed**.
- [ ] Confirm active social profile links (`GitHub`, `LinkedIn`, `YouTube`, `Behance`, `Instagram`) and whether any additional channels (e.g., X/Twitter, Hugging Face, WhatsApp Business) should be added.
