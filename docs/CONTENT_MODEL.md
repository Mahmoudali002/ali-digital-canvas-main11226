# Content Model, Publication Workflow & CMS-Ready Repository

**Core Modules:** `src/content/{types,validators,repository,default-repository,context,use-content,ContentProvider}.ts(x)`  
**Localized Bundles:** `src/content/en/*` and `src/content/ar/*`

---

## 1. Content Domain Inventory

Each locale bundle (`LocaleContentBundle`) organizes 12 structured content domains:

| Domain | Type | Current Public State |
| :--- | :--- | :--- |
| `profile` | `ProfileContent` | Verified identity, local portrait (`/images/portrait/mahmoud-about.jpg`), bio, pillars, contact channels |
| `projects` | `ProjectRecord[]` | 10 structured entries held in `draft`, `prototype`, or `concept` (`0` unverified published) |
| `caseStudies` | `CaseStudyRecord[]` | Dedicated `mobile-magic` case study model held in `draft` (zero invented outcomes) |
| `experience` | `ExperienceRecord[]` | Empty array (`[]`) awaiting verified employer/role timeline |
| `skills` | `SkillGroup[]` | 5 categorized capability groups (`published`) |
| `certifications` | `CertificationRecord[]` | 4 existing certifications held in `draft` awaiting official verification URLs |
| `services` | `ServiceRecord[]` | 6 bilingual service offerings (`published`) |
| `creativeGallery` | `CreativeGalleryItem[]` | 8 legacy Behance titles held in `draft` awaiting original artwork & per-project URLs |
| `videos` | `VideoRecord[]` | 6 concrete YouTube video IDs from `@MahmoudAli-002` (`published`, `?si=` stripped, zero Unsplash fallbacks) |
| `testimonials` | `TestimonialRecord[]` | Empty array (`[]`) — anonymous placeholders removed |
| `socials` / `navigation` / `workflows` / `seo` | Typed structs | Fully localized EN & AR metadata and links |

---

## 2. Publication Workflow & Integrity Enforcement

Every publishable content type carries `status: PublicationStatus`:

```ts
type PublicationStatus = "published" | "draft" | "prototype" | "concept" | "archived";
```

### Runtime Publication Gate (`src/content/repository.ts`)
- `getPublishedProjects()`, `getFeaturedProjects()`, `getPublishedCaseStudyBySlug()`, `getPublishedCertifications()`, `getPublishedCreativeItems()`, `getPublishedExperience()`, and `getPublishedTestimonials()` **unconditionally filter to `status === "published"`**.
- Direct URL requests to a `draft`, `prototype`, `concept`, or `archived` slug (for example `/en/projects/mobile-magic`) return `null` from the repository and render the localized "Case study not found" screen.

### Zero-Dependency Schema Validator (`src/content/validators.ts`)
Rather than reintroducing a vulnerable third-party validation library prematurely, `src/content/validators.ts` provides strictly typed validation rules verified in automated tests (`src/test/content-validation.test.ts`):

- **Forbidden URLs blocked on published records:** `"#"`, `/__l5e/`, `lovable.dev`, `gpteng.co`, `images.unsplash.com`, `lovable-uploads`.
- **Generic profile links blocked on published projects:** `https://github.com/mahmoudali002` and `https://www.behance.net/mahmoudali002` cannot masquerade as specific project repos/galleries.
- **Completeness gate on `published` records:**
  - Projects require kebab-case unique `slug`, `title`, meaningful `summary` (≥ 20 chars), non-empty `stack`, and verified local `coverImage` with non-empty `alt`.
  - Case studies require documented `businessProblem`, `proposedSolution`, `toolsAndTechnologies`, and valid local screenshots (if provided).
  - Certifications require a valid `https://` `verificationUrl`.
  - Testimonials require named attribution and `permissionDocumented: true`.
- **Cross-Locale Parity (`validateCrossLocaleParity`):** Ensures every published project slug exists in both `en` and `ar`.

---

## 3. CMS Migration Readiness

All UI components depend exclusively on the `ContentRepository` interface injected via `<ContentProvider>`. To adopt a headless CMS in a future phase:
1. Implement `CmsContentRepository implements ContentRepository` fetching or pre-fetching localized records.
2. Run `validateContentBundle()` on fetched payloads before promotion.
3. Pass `<ContentProvider repository={cmsRepository}>` in `src/App.tsx` — zero page or component refactors required.
