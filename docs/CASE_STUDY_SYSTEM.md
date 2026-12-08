# Reusable Case Study System & Mobile Magic Draft Model

**Core Components:**
- [CaseStudyView.tsx](../src/components/projects/CaseStudyView.tsx) — Reusable bilingual EN/AR & LTR/RTL case study layout
- [ProjectCard.tsx](../src/components/projects/ProjectCard.tsx) — Reusable published project card linking to `/:locale/projects/:slug`
- [ProjectDetailPage.tsx](../src/pages/ProjectDetailPage.tsx) — Route controller with published-only lookup & localized missing-project fallback

**Mobile Magic Content Models:**
- [src/content/en/case-studies.ts](../src/content/en/case-studies.ts)
- [src/content/ar/case-studies.ts](../src/content/ar/case-studies.ts)

---

## 1. Reusable Case Study Schema (`CaseStudyRecord`)

Every case study supports the following fields, rendered **conditionally** so incomplete or compact projects never display empty placeholder sections:

| Field | Required When `published`? | Conditional UI Behavior |
| :--- | :---: | :--- |
| `slug`, `title`, `shortSummary`, `category`, `status` | Yes | Rendered in semantic `<header>` with category & status badges |
| `year`, `role`, `client` | Optional | Added to `<dl>` metadata grid only when populated |
| `objectives` | Optional | Checklist card rendered only when `objectives.length > 0` |
| `businessProblem` & `proposedSolution` | Yes | Dedicated narrative sections |
| `technicalArchitecture` | Optional | Architecture section rendered only when populated |
| `toolsAndTechnologies` | Yes | Sidebar badge list rendered only when non-empty |
| `implementationWorkflow` | Optional | Semantic `<ol><li>` numbered steps rendered only when non-empty |
| `screenshots` | Optional | `<figure>/<figcaption>` gallery rendered only when `screenshots.length > 0`; validated as local verified assets |
| `results` (+ `ecommerceDetails.verifiedBusinessResults`) | Optional | Documented results card rendered **only** when verified results are provided |
| `links` (`repository`, `liveDemo`, `behance`) | Optional | Action bar rendered only when at least one validated `https://` link exists |
| `relatedSlugs` | Optional | Resolves strictly through `repo.getRelatedProjects()` — **never displays drafts/concepts** |

---

## 2. Dedicated Mobile Magic Case Study Model (`slug: "mobile-magic"`)

To document **Mobile Magic** without mixing unverified copy into public routes, `CaseStudyRecord` includes an optional `ecommerceDetails?: EcommerceCaseStudyDetails` block supporting all nine required domains in both English and Arabic:

1. `businessBackground` — Business background & market context
2. `ecommercePresence` — Storefront channels, catalog structure & touchpoints
3. `digitalMarketingStrategy` — Verified marketing channels & campaign strategy
4. `aiContentCreation` — AI-assisted product visuals, copy & campaign workflows
5. `automationWorkflows` — Deployed order, marketing & content automation pipelines
6. `productPresentation` — Visual consistency, photography & product listing improvements
7. `websiteDevelopment` — Storefront engineering deliverables & UX upgrades
8. `operationalImprovements` — Verified internal workflow & efficiency improvements
9. `verifiedBusinessResults` — Strictly `[]` until approved factual evidence is provided

### Publication Safeguards Active for Mobile Magic
- `status: "draft"` in both `en` and `ar` bundles (`projects.ts` and `case-studies.ts`).
- `results: []` and `verifiedBusinessResults: []` — **zero invented revenue, traffic, or conversion numbers**.
- Requesting `/en/projects/mobile-magic` or `/ar/projects/mobile-magic` returns the localized "Case study not found" state until Mahmoud supplies verified facts, real screenshots, approves copy, and promotes `status` to `"published"` (at which point `validateContentBundle()` enforces completeness automatically).
