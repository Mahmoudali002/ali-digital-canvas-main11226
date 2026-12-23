import type { Locale } from "@/i18n/types";
import type {
  ArticleRecord,
  CaseStudyRecord,
  CertificationRecord,
  CreativeCategoryId,
  CreativeGalleryItem,
  EducationRecord,
  ExperienceRecord,
  FaqItemRecord,
  LanguageRecord,
  LocaleContentBundle,
  NavigationItem,
  ProfileContent,
  ProjectCategoryId,
  ProjectRecord,
  RouteKey,
  SeoMeta,
  ServiceOfferRecord,
  ServiceRecord,
  SkillGroup,
  SocialProfile,
  TestimonialRecord,
  VideoRecord,
  WorkflowContent,
} from "./types";

export interface ContentRepository {
  getBundle(locale: Locale): LocaleContentBundle;
  getProfile(locale: Locale): ProfileContent;
  getPublishedProjects(locale: Locale, category?: ProjectCategoryId | "all"): ProjectRecord[];
  getFeaturedProjects(locale: Locale): ProjectRecord[];
  getPublishedCaseStudyBySlug(locale: Locale, slug: string): CaseStudyRecord | null;
  getRelatedProjects(locale: Locale, slug: string): ProjectRecord[];
  getPublishedArticles(locale: Locale): ArticleRecord[];
  getArticleBySlug(locale: Locale, slug: string): ArticleRecord | null;
  getRelatedArticles(locale: Locale, slug: string): ArticleRecord[];
  getPublishedServices(locale: Locale): ServiceRecord[];
  getPublishedServiceOffers(locale: Locale): ServiceOfferRecord[];
  getPublishedFaqItems(locale: Locale): FaqItemRecord[];
  getPublishedSkills(locale: Locale): SkillGroup[];
  getPublishedExperience(locale: Locale): ExperienceRecord[];
  getPublishedEducation(locale: Locale): EducationRecord[];
  getPublishedLanguages(locale: Locale): LanguageRecord[];
  getPublishedCertifications(locale: Locale): CertificationRecord[];
  getPublishedCreativeItems(locale: Locale, category?: CreativeCategoryId | "all"): CreativeGalleryItem[];
  getPublishedVideos(locale: Locale): VideoRecord[];
  getPublishedTestimonials(locale: Locale): TestimonialRecord[];
  getWorkflows(locale: Locale): WorkflowContent;
  getSocials(locale: Locale): SocialProfile[];
  getNavigation(locale: Locale): NavigationItem[];
  getSeo(locale: Locale, route: RouteKey): SeoMeta;
}

export class LocalContentRepository implements ContentRepository {
  private readonly bundles: Record<Locale, LocaleContentBundle>;

  constructor(bundles: Record<Locale, LocaleContentBundle>) {
    this.bundles = bundles;
  }

  getBundle(locale: Locale): LocaleContentBundle {
    return this.bundles[locale];
  }

  getProfile(locale: Locale): ProfileContent {
    return this.bundles[locale].profile;
  }

  getPublishedProjects(locale: Locale, category: ProjectCategoryId | "all" = "all"): ProjectRecord[] {
    const published = this.bundles[locale].projects.filter((p) => p.status === "published");
    if (category === "all") return published;
    return published.filter((p) => p.category === category);
  }

  getFeaturedProjects(locale: Locale): ProjectRecord[] {
    return this.getPublishedProjects(locale).filter((p) => p.featured);
  }

  getPublishedCaseStudyBySlug(locale: Locale, slug: string): CaseStudyRecord | null {
    const found = this.bundles[locale].caseStudies.find(
      (cs) => cs.slug === slug && cs.status === "published",
    );
    return found ?? null;
  }

  getRelatedProjects(locale: Locale, slug: string): ProjectRecord[] {
    const cs = this.getPublishedCaseStudyBySlug(locale, slug);
    const published = this.getPublishedProjects(locale);
    if (!cs) return [];

    if (cs.relatedSlugs && cs.relatedSlugs.length > 0) {
      const slugSet = new Set(cs.relatedSlugs);
      return published.filter((p) => p.slug !== slug && slugSet.has(p.slug));
    }

    return published.filter((p) => p.slug !== slug && p.category === cs.category).slice(0, 3);
  }

  getPublishedArticles(locale: Locale): ArticleRecord[] {
    return this.bundles[locale].articles
      .filter((a) => a.status === "published")
      .slice()
      .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  }

  getArticleBySlug(locale: Locale, slug: string): ArticleRecord | null {
    const found = this.bundles[locale].articles.find(
      (a) => a.slug === slug && a.status === "published",
    );
    return found ?? null;
  }

  getRelatedArticles(locale: Locale, slug: string): ArticleRecord[] {
    const current = this.getArticleBySlug(locale, slug);
    if (!current) return [];
    const others = this.getPublishedArticles(locale).filter((a) => a.slug !== slug);
    const explicit = (current.relatedSlugs ?? [])
      .map((s) => others.find((a) => a.slug === s))
      .filter((a): a is ArticleRecord => Boolean(a));
    if (explicit.length > 0) return explicit;
    return others.slice(0, 3);
  }

  getPublishedServices(locale: Locale): ServiceRecord[] {
    return this.bundles[locale].services.filter((s) => s.status === "published");
  }

  getPublishedServiceOffers(locale: Locale): ServiceOfferRecord[] {
    return this.bundles[locale].serviceOffers.filter((s) => s.status === "published");
  }

  getPublishedFaqItems(locale: Locale): FaqItemRecord[] {
    return this.bundles[locale].faqItems.filter((f) => f.status === "published");
  }

  getPublishedSkills(locale: Locale): SkillGroup[] {
    return this.bundles[locale].skills.filter((s) => s.status === "published");
  }

  getPublishedExperience(locale: Locale): ExperienceRecord[] {
    return this.bundles[locale].experience.filter((e) => e.status === "published");
  }

  getPublishedEducation(locale: Locale): EducationRecord[] {
    return this.bundles[locale].education.filter((e) => e.status === "published");
  }

  getPublishedLanguages(locale: Locale): LanguageRecord[] {
    return this.bundles[locale].languages.filter((l) => l.status === "published");
  }

  getPublishedCertifications(locale: Locale): CertificationRecord[] {
    return this.bundles[locale].certifications.filter((c) => c.status === "published");
  }

  getPublishedCreativeItems(
    locale: Locale,
    category: CreativeCategoryId | "all" = "all",
  ): CreativeGalleryItem[] {
    const published = this.bundles[locale].creativeGallery.filter((item) => item.status === "published");
    if (category === "all") return published;
    return published.filter((item) => item.category === category);
  }

  getPublishedVideos(locale: Locale): VideoRecord[] {
    return this.bundles[locale].videos.filter((v) => v.status === "published");
  }

  getPublishedTestimonials(locale: Locale): TestimonialRecord[] {
    return this.bundles[locale].testimonials.filter((t) => t.status === "published");
  }

  getWorkflows(locale: Locale): WorkflowContent {
    return this.bundles[locale].workflows;
  }

  getSocials(locale: Locale): SocialProfile[] {
    return this.bundles[locale].socials;
  }

  getNavigation(locale: Locale): NavigationItem[] {
    return this.bundles[locale].navigation;
  }

  getSeo(locale: Locale, route: RouteKey): SeoMeta {
    return this.bundles[locale].seo[route];
  }
}
