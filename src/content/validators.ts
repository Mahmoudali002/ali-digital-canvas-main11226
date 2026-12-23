import {
  CREATIVE_CATEGORIES,
  PUBLICATION_STATUSES,
  type CaseStudyRecord,
  type CertificationRecord,
  type CreativeCategoryId,
  type CreativeGalleryItem,
  type LocaleContentBundle,
  type ProjectCategoryId,
  type ProjectRecord,
  type PublicationStatus,
  type TestimonialRecord,
} from "./types";

export interface ValidationIssue {
  path: string;
  code: string;
  message: string;
}

export interface ValidationResult {
  valid: boolean;
  issues: ValidationIssue[];
}

const FORBIDDEN_SUBSTRINGS = [
  "/__l5e/",
  "lovable.dev",
  "gpteng.co",
  "images.unsplash.com",
  "lovable-uploads",
];

const GENERIC_PROFILE_URLS = new Set([
  "https://github.com/mahmoudali002",
  "https://github.com/mahmoudali002/",
  "https://www.behance.net/mahmoudali002",
  "https://www.behance.net/mahmoudali002/",
]);

export function isValidPublicationStatus(value: string): value is PublicationStatus {
  return (PUBLICATION_STATUSES as readonly string[]).includes(value);
}

export function isValidCreativeCategory(value: string): value is CreativeCategoryId {
  return (CREATIVE_CATEGORIES as readonly string[]).includes(value);
}

export function isForbiddenUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed || trimmed === "#") return true;
  const lower = trimmed.toLowerCase();
  return FORBIDDEN_SUBSTRINGS.some((fragment) => lower.includes(fragment));
}

export function isValidExternalHttpsUrl(url: string): boolean {
  if (isForbiddenUrl(url)) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function isValidLocalAssetPath(src: string): boolean {
  const trimmed = src.trim();
  if (!trimmed || isForbiddenUrl(trimmed)) return false;
  return trimmed.startsWith("/") && !trimmed.startsWith("//");
}

function validateProjectLinks(
  links: ProjectRecord["links"],
  basePath: string,
  issues: ValidationIssue[],
): void {
  if (!links) return;

  if (links.liveDemo !== undefined) {
    if (!isValidExternalHttpsUrl(links.liveDemo)) {
      issues.push({
        path: `${basePath}.links.liveDemo`,
        code: "INVALID_DEMO_URL",
        message: "Published liveDemo must be a valid https:// URL and never a placeholder (#).",
      });
    }
  }

  if (links.repository !== undefined) {
    if (!isValidExternalHttpsUrl(links.repository)) {
      issues.push({
        path: `${basePath}.links.repository`,
        code: "INVALID_REPO_URL",
        message: "Published repository link must be a valid https:// URL.",
      });
    } else if (GENERIC_PROFILE_URLS.has(links.repository.trim().toLowerCase())) {
      issues.push({
        path: `${basePath}.links.repository`,
        code: "GENERIC_PROFILE_LINK",
        message: "Published project repository must point to a specific repository, not a generic profile root.",
      });
    }
  }

  if (links.behance !== undefined) {
    if (!isValidExternalHttpsUrl(links.behance)) {
      issues.push({
        path: `${basePath}.links.behance`,
        code: "INVALID_BEHANCE_URL",
        message: "Published Behance link must be a valid https:// URL.",
      });
    } else if (GENERIC_PROFILE_URLS.has(links.behance.trim().toLowerCase())) {
      issues.push({
        path: `${basePath}.links.behance`,
        code: "GENERIC_PROFILE_LINK",
        message: "Published Behance link must point to a specific project gallery, not a generic profile root.",
      });
    }
  }
}

export function validatePublishedProject(
  project: ProjectRecord,
  basePath = `projects[${project.slug}]`,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (!isValidPublicationStatus(project.status)) {
    issues.push({
      path: `${basePath}.status`,
      code: "INVALID_STATUS",
      message: `Unknown publication status: ${String(project.status)}`,
    });
  }

  if (project.status !== "published") {
    return issues;
  }

  if (!project.slug.trim() || !/^[a-z0-9-]+$/.test(project.slug)) {
    issues.push({
      path: `${basePath}.slug`,
      code: "INVALID_SLUG",
      message: "Published project slug must be lowercase kebab-case.",
    });
  }

  if (!project.title.trim()) {
    issues.push({
      path: `${basePath}.title`,
      code: "MISSING_TITLE",
      message: "Published project requires a non-empty title.",
    });
  }

  if (!project.summary.trim() || project.summary.trim().length < 20) {
    issues.push({
      path: `${basePath}.summary`,
      code: "INCOMPLETE_SUMMARY",
      message: "Published project requires a meaningful summary (at least 20 characters).",
    });
  }

  // Marketing case studies carry no software stack; require one only where the
  // work is a technical build.
  const technicalCategories: ProjectCategoryId[] = ["ai-applications", "ai-agents", "creative-ai", "web-development"];
  if (technicalCategories.includes(project.category) && (!project.stack || project.stack.length === 0)) {
    issues.push({
      path: `${basePath}.stack`,
      code: "MISSING_STACK",
      message: "Published technical project requires at least one verified technology in stack.",
    });
  }

  // Evidence for a published card can be a verified cover image or an outbound
  // link to the live work; a marketing case has no screenshot of ours to show.
  const hasCover =
    project.coverImage &&
    isValidLocalAssetPath(project.coverImage.src) &&
    Boolean(project.coverImage.alt.trim());
  const hasExtraLinks = (project.extraLinks?.length ?? 0) > 0;
  if (!hasCover && !hasExtraLinks) {
    issues.push({
      path: `${basePath}.coverImage`,
      code: "MISSING_VERIFIED_COVER",
      message: "Published project requires a verified local coverImage or an outbound link to the work.",
    });
  }

  validateProjectLinks(project.links, basePath, issues);
  return issues;
}

export function validatePublishedCaseStudy(
  cs: CaseStudyRecord,
  basePath = `caseStudies[${cs.slug}]`,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (!isValidPublicationStatus(cs.status)) {
    issues.push({
      path: `${basePath}.status`,
      code: "INVALID_STATUS",
      message: `Unknown publication status: ${String(cs.status)}`,
    });
  }

  if (cs.status !== "published") {
    return issues;
  }

  if (!cs.slug.trim() || !/^[a-z0-9-]+$/.test(cs.slug)) {
    issues.push({
      path: `${basePath}.slug`,
      code: "INVALID_SLUG",
      message: "Published case study slug must be lowercase kebab-case.",
    });
  }

  if (!cs.title.trim()) {
    issues.push({
      path: `${basePath}.title`,
      code: "MISSING_TITLE",
      message: "Published case study requires a title.",
    });
  }

  if (!cs.shortSummary.trim() || cs.shortSummary.trim().length < 20) {
    issues.push({
      path: `${basePath}.shortSummary`,
      code: "INCOMPLETE_SUMMARY",
      message: "Published case study requires a meaningful shortSummary.",
    });
  }

  if (!cs.businessProblem?.trim() || !cs.proposedSolution?.trim()) {
    issues.push({
      path: `${basePath}.narrative`,
      code: "INCOMPLETE_CASE_STUDY",
      message: "Published case study must document both businessProblem and proposedSolution.",
    });
  }

  if (!cs.toolsAndTechnologies || cs.toolsAndTechnologies.length === 0) {
    issues.push({
      path: `${basePath}.toolsAndTechnologies`,
      code: "MISSING_TOOLS",
      message: "Published case study requires verified toolsAndTechnologies.",
    });
  }

  if (cs.screenshots) {
    cs.screenshots.forEach((shot, idx) => {
      if (!isValidLocalAssetPath(shot.src) || !shot.alt.trim()) {
        issues.push({
          path: `${basePath}.screenshots[${idx}]`,
          code: "INVALID_SCREENSHOT",
          message: "Published screenshot must be a verified local asset with descriptive alt text.",
        });
      }
    });
  }

  validateProjectLinks(cs.links, basePath, issues);
  return issues;
}

export function validatePublishedCertification(
  cert: CertificationRecord,
  basePath = `certifications[${cert.id}]`,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (cert.status !== "published") return issues;

  // A verification link is optional: credentials without a public issuer link
  // are listed by name, issuer and year only. When a link is given it must be
  // a real https:// URL.
  if (cert.verificationUrl && !isValidExternalHttpsUrl(cert.verificationUrl)) {
    issues.push({
      path: `${basePath}.verificationUrl`,
      code: "INVALID_VERIFICATION_URL",
      message: "Certification verification URL must be a valid https:// link.",
    });
  }

  return issues;
}

export function validatePublishedCreativeItem(
  item: CreativeGalleryItem,
  basePath = `creativeGallery[${item.slug}]`,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];

  if (!isValidCreativeCategory(item.category)) {
    issues.push({
      path: `${basePath}.category`,
      code: "INVALID_CREATIVE_CATEGORY",
      message: `Unknown Creative Lab category: ${String(item.category)}`,
    });
  }

  if (item.status !== "published") return issues;

  if (!item.coverImage || !isValidLocalAssetPath(item.coverImage.src) || !item.coverImage.alt.trim()) {
    issues.push({
      path: `${basePath}.coverImage`,
      code: "MISSING_VERIFIED_ARTWORK",
      message: "Published creative gallery item requires verified local artwork with alt text.",
    });
  }

  if (item.behanceUrl && (!isValidExternalHttpsUrl(item.behanceUrl) || GENERIC_PROFILE_URLS.has(item.behanceUrl.toLowerCase()))) {
    issues.push({
      path: `${basePath}.behanceUrl`,
      code: "INVALID_BEHANCE_URL",
      message: "Published creative item Behance URL must point to a specific gallery project.",
    });
  }

  return issues;
}

export function validatePublishedTestimonial(
  item: TestimonialRecord,
  basePath = `testimonials[${item.id}]`,
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  if (item.status !== "published") return issues;

  if (!item.authorName.trim() || !item.authorRole.trim() || !item.permissionDocumented) {
    issues.push({
      path: basePath,
      code: "UNVERIFIED_TESTIMONIAL",
      message: "Published testimonial requires named attribution and documented permission.",
    });
  }

  return issues;
}

export function validateContentBundle(bundle: LocaleContentBundle): ValidationResult {
  const issues: ValidationIssue[] = [];

  if (!isValidLocalAssetPath(bundle.profile.portrait.src)) {
    issues.push({
      path: `${bundle.locale}.profile.portrait.src`,
      code: "INVALID_PORTRAIT_PATH",
      message: "Profile portrait must resolve from a local non-Lovable path.",
    });
  }

  const projectSlugs = new Set<string>();
  for (const project of bundle.projects) {
    if (projectSlugs.has(project.slug)) {
      issues.push({
        path: `${bundle.locale}.projects[${project.slug}]`,
        code: "DUPLICATE_SLUG",
        message: `Duplicate project slug detected: "${project.slug}".`,
      });
    }
    projectSlugs.add(project.slug);
    issues.push(...validatePublishedProject(project, `${bundle.locale}.projects[${project.slug}]`));
  }

  const caseStudySlugs = new Set<string>();
  for (const cs of bundle.caseStudies) {
    if (caseStudySlugs.has(cs.slug)) {
      issues.push({
        path: `${bundle.locale}.caseStudies[${cs.slug}]`,
        code: "DUPLICATE_SLUG",
        message: `Duplicate case study slug detected: "${cs.slug}".`,
      });
    }
    caseStudySlugs.add(cs.slug);
    issues.push(...validatePublishedCaseStudy(cs, `${bundle.locale}.caseStudies[${cs.slug}]`));
  }

  for (const cert of bundle.certifications) {
    issues.push(...validatePublishedCertification(cert, `${bundle.locale}.certifications[${cert.id}]`));
  }

  for (const item of bundle.creativeGallery) {
    issues.push(...validatePublishedCreativeItem(item, `${bundle.locale}.creativeGallery[${item.slug}]`));
  }

  for (const testimonial of bundle.testimonials) {
    issues.push(...validatePublishedTestimonial(testimonial, `${bundle.locale}.testimonials[${testimonial.id}]`));
  }

  return { valid: issues.length === 0, issues };
}

export function validateCrossLocaleParity(
  enBundle: LocaleContentBundle,
  arBundle: LocaleContentBundle,
): ValidationResult {
  const issues: ValidationIssue[] = [];

  const enPublishedProjectSlugs = new Set(
    enBundle.projects.filter((p) => p.status === "published").map((p) => p.slug),
  );
  const arPublishedProjectSlugs = new Set(
    arBundle.projects.filter((p) => p.status === "published").map((p) => p.slug),
  );

  for (const slug of enPublishedProjectSlugs) {
    if (!arPublishedProjectSlugs.has(slug)) {
      issues.push({
        path: `parity.projects[${slug}]`,
        code: "MISSING_AR_TRANSLATION",
        message: `Published EN project "${slug}" is missing a published AR counterpart.`,
      });
    }
  }

  for (const slug of arPublishedProjectSlugs) {
    if (!enPublishedProjectSlugs.has(slug)) {
      issues.push({
        path: `parity.projects[${slug}]`,
        code: "MISSING_EN_TRANSLATION",
        message: `Published AR project "${slug}" is missing a published EN counterpart.`,
      });
    }
  }

  return { valid: issues.length === 0, issues };
}
