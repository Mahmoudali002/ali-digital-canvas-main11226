import type { Locale } from "@/i18n/types";

export const PUBLICATION_STATUSES = [
  "published",
  "draft",
  "prototype",
  "concept",
  "archived",
] as const;

export type PublicationStatus = (typeof PUBLICATION_STATUSES)[number];

export const PROJECT_CATEGORIES = [
  "ai-applications",
  "ai-agents",
  "creative-ai",
  "digital-marketing",
  "web-development",
] as const;

export type ProjectCategoryId = (typeof PROJECT_CATEGORIES)[number];

export const CREATIVE_CATEGORIES = [
  "ai-images",
  "ai-advertising",
  "generative-design",
  "ai-video",
  "creative-compositions",
] as const;

export type CreativeCategoryId = (typeof CREATIVE_CATEGORIES)[number];

export type ServiceIconId =
  | "compass"
  | "sparkles"
  | "bot"
  | "message-square-code"
  | "video"
  | "palette"
  | "workflow";

export type SocialIconId =
  | "github"
  | "linkedin"
  | "youtube"
  | "behance"
  | "instagram"
  | "mail";

export type RouteKey =
  | "home"
  | "projects"
  | "projectDetail"
  | "articles"
  | "articleDetail"
  | "creative"
  | "about"
  | "services"
  | "contact"
  | "notFound";

export interface ImageAsset {
  src: string;
  srcSetWebp?: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}

export interface ProfilePillar {
  title: string;
  description: string;
  tags?: string[];
}

export interface ProfileContent {
  name: string;
  monogram: string;
  roleBadge: string;
  titles: string[];
  tagline: string;
  bio: string;
  location: string;
  email: string;
  phone: string;
  cvUrl?: string;
  portrait: ImageAsset;
  pillars: ProfilePillar[];
}

export interface ProjectLinks {
  repository?: string;
  liveDemo?: string;
  behance?: string;
  video?: string;
}

export interface ProjectRecord {
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategoryId;
  status: PublicationStatus;
  featured: boolean;
  year?: string;
  role?: string;
  client?: string;
  result?: string;
  stack: string[];
  coverImage?: ImageAsset;
  links?: ProjectLinks;
  extraLinks?: { label: string; href: string }[];
  caseStudySlug?: string;
}

export interface EcommerceCaseStudyDetails {
  businessOverview?: string;
  brandIdentity?: string;
  websiteAndEcommerce?: string;
  digitalMarketing?: string;
  aiContentProduction?: string;
  automation?: string;
  technicalImplementation?: string;
  verifiedOutcomes?: string[];
}

export interface CaseStudyRecord {
  slug: string;
  title: string;
  shortSummary: string;
  category: ProjectCategoryId;
  status: PublicationStatus;
  year?: string;
  role?: string;
  client?: string;
  objectives?: string[];
  businessProblem?: string;
  proposedSolution?: string;
  technicalArchitecture?: string;
  toolsAndTechnologies: string[];
  implementationWorkflow?: string[];
  screenshots?: ImageAsset[];
  /** Optional heading override for the screenshots section. */
  screenshotsHeading?: string;
  videos?: VideoRecord[];
  results?: string[];
  links?: ProjectLinks;
  /** Optional label override for the case study's live-demo button. */
  liveDemoLabel?: string;
  relatedSlugs?: string[];
  ecommerceDetails?: EcommerceCaseStudyDetails;
}

export interface ExperienceRecord {
  id: string;
  role: string;
  organization: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  status: PublicationStatus;
}

export interface EducationRecord {
  id: string;
  degree: string;
  institution: string;
  period: string;
  location?: string;
  status: PublicationStatus;
}

export interface LanguageRecord {
  id: string;
  name: string;
  level: string;
  status: PublicationStatus;
}

export interface SkillGroup {
  id: string;
  group: string;
  items: string[];
  status: PublicationStatus;
}

export interface CertificationRecord {
  id: string;
  title: string;
  /** Issuing body, when it is known. */
  organization?: string;
  /** Year awarded, when it is known. */
  year?: string;
  verificationUrl?: string;
  credentialId?: string;
  status: PublicationStatus;
}

export interface ServiceRecord {
  id: string;
  title: string;
  icon: ServiceIconId;
  summary: string;
  bullets: string[];
  ctaLabel: string;
  contactSubject: string;
  accent: "primary" | "accent";
  status: PublicationStatus;
}

/** One question and answer in the Services page FAQ. */
export interface FaqItemRecord {
  id: string;
  question: string;
  answer: string;
  status: PublicationStatus;
}

/** A priced service offer on the Services page. */
export interface ServiceOfferRecord {
  id: string;
  title: string;
  summary: string;
  /** Who the offer is for, in one line. */
  audience: string;
  /** Starting price, already formatted for the locale. */
  priceFrom: string;
  /** Expected duration, already formatted for the locale. */
  duration: string;
  /** The three delivery steps, in order. */
  steps: string[];
  /** Anything the price does not include. */
  note?: string;
  icon: ServiceIconId;
  status: PublicationStatus;
}

export interface CreativeGalleryItem {
  slug: string;
  title: string;
  category: CreativeCategoryId;
  summary: string;
  details?: string;
  tools: string[];
  coverImage?: ImageAsset;
  behanceUrl?: string;
  status: PublicationStatus;
}

export interface VideoRecord {
  id: string;
  title: string;
  type: string;
  url: string;
  status: PublicationStatus;
}

export interface TestimonialRecord {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  sourceUrl?: string;
  permissionDocumented: boolean;
  status: PublicationStatus;
}

export interface SocialProfile {
  id: string;
  name: string;
  url: string;
  icon: SocialIconId;
}

export interface NavigationItem {
  key: "home" | "projects" | "articles" | "creative" | "about" | "services" | "contact";
  label: string;
  path: string;
}

export interface SeoMeta {
  title: string;
  description: string;
  ogType: "website" | "article" | "profile";
}

export interface WorkflowContent {
  aiWorkflow: string[];
  creativePipeline: string[];
}

/** One paragraph-level block inside an article section. */
export interface ArticleStep {
  title: string;
  body: string;
}

export interface ArticleCallout {
  title: string;
  body: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs?: string[];
  steps?: ArticleStep[];
  bullets?: string[];
  checklist?: string[];
  callout?: ArticleCallout;
}

export interface ArticleFaqItem {
  question: string;
  answer: string;
}

export interface ArticleCta {
  title: string;
  body: string;
  label: string;
  subject: string;
}

/** A long-form article: written content, not a project case study. */
export interface ArticleRecord {
  slug: string;
  /** On-page headline. */
  title: string;
  /** Browser title and search result title, in the page language. */
  seoTitle: string;
  /** Meta description, in the page language. */
  description: string;
  /** Short summary used on the articles list and in the article header. */
  excerpt: string;
  status: PublicationStatus;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  updatedAt?: string;
  readingMinutes: number;
  tags: string[];
  /** Who the article is written for, in one line. */
  audience: string;
  takeaways: string[];
  sections: ArticleSection[];
  faq?: ArticleFaqItem[];
  cta?: ArticleCta;
  /** Slug of a published case study the article points to. */
  relatedCaseStudySlug?: string;
  relatedSlugs?: string[];
}

export interface LocaleContentBundle {
  locale: Locale;
  profile: ProfileContent;
  projects: ProjectRecord[];
  caseStudies: CaseStudyRecord[];
  articles: ArticleRecord[];
  experience: ExperienceRecord[];
  education: EducationRecord[];
  languages: LanguageRecord[];
  skills: SkillGroup[];
  certifications: CertificationRecord[];
  services: ServiceRecord[];
  serviceOffers: ServiceOfferRecord[];
  faqItems: FaqItemRecord[];
  creativeGallery: CreativeGalleryItem[];
  videos: VideoRecord[];
  testimonials: TestimonialRecord[];
  socials: SocialProfile[];
  navigation: NavigationItem[];
  workflows: WorkflowContent;
  seo: Record<RouteKey, SeoMeta>;
}
