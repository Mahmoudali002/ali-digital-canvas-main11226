export const SUPPORTED_LOCALES = ["en", "ar"] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];
export type Direction = "ltr" | "rtl";

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "mahmoud_portfolio_locale";

export interface TranslationDictionary {
  common: {
    skipToContent: string;
    toggleMenu: string;
    switchLanguageLabel: string;
    switchLanguageAria: string;
    backToHome: string;
    backToProjects: string;
    downloadResume: string;
    hireMe: string;
    viewProjects: string;
    exploreCreative: string;
    readCaseStudy: string;
    playVideoPrefix: string;
    videoDialogDescription: string;
    videoPlayerFallbackTitle: string;
    visitChannel: string;
    visitBehance: string;
    visitGitHub: string;
  };
  nav: {
    home: string;
    projects: string;
    creative: string;
    about: string;
    contact: string;
    primaryAria: string;
  };
  home: {
    featuredEyebrow: string;
    featuredTitle: string;
    featuredDescription: string;
    featuredEmptyTitle: string;
    featuredEmptyBody: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesDescription: string;
    workflowEyebrow: string;
    workflowTitle: string;
    workflowDescription: string;
    aiWorkflowTitle: string;
    creativePipelineTitle: string;
    videosEyebrow: string;
    videosTitle: string;
    videosDescription: string;
    contactBadge: string;
    contactTitleLead: string;
    contactTitleAccent: string;
    contactTitleTrail: string;
    contactDescription: string;
    contactCta: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    filterAria: string;
    categories: {
      all: string;
      "ai-applications": string;
      "ai-agents": string;
      "creative-ai": string;
    };
    emptyStateTitle: string;
    emptyStateBody: string;
    emptyCategoryBody: string;
    repository: string;
    liveDemo: string;
    behance: string;
    statusLabels: {
      published: string;
      draft: string;
      prototype: string;
      concept: string;
      archived: string;
    };
  };
  caseStudy: {
    backToProjects: string;
    overview: string;
    objectives: string;
    businessProblem: string;
    proposedSolution: string;
    technicalArchitecture: string;
    toolsAndTechnologies: string;
    implementationWorkflow: string;
    verifiedScreenshots: string;
    documentedResults: string;
    relatedProjects: string;
    projectLinks: string;
    repository: string;
    liveDemo: string;
    behance: string;
    metaYear: string;
    metaRole: string;
    metaClient: string;
    metaCategory: string;
    metaStatus: string;
    notFoundTitle: string;
    notFoundDescription: string;
    ecommerceSections: {
      businessBackground: string;
      ecommercePresence: string;
      digitalMarketingStrategy: string;
      aiContentCreation: string;
      automationWorkflows: string;
      productPresentation: string;
      websiteDevelopment: string;
      operationalImprovements: string;
    };
  };
  creative: {
    eyebrow: string;
    title: string;
    description: string;
    emptyStateTitle: string;
    emptyStateBody: string;
    videosEyebrow: string;
    videosTitle: string;
    videosDescription: string;
  };
  about: {
    eyebrow: string;
    title: string;
    portraitAlt: string;
    pillarsHeading: string;
    skillsEyebrow: string;
    skillsTitle: string;
    skillsDescription: string;
    experienceEyebrow: string;
    experienceTitle: string;
    experienceEmpty: string;
    certificationsEyebrow: string;
    certificationsTitle: string;
    certificationsEmpty: string;
    verifyCredential: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    availabilityBadge: string;
    startProjectCta: string;
    directChannelsHeading: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    socialHeading: string;
    phase3NoteTitle: string;
    phase3NoteBody: string;
  };
  footer: {
    navigateHeading: string;
    connectHeading: string;
    rightsReserved: string;
    builtNoteLead: string;
    builtNoteAccent: string;
    builtNoteTrail: string;
  };
  notFound: {
    code: string;
    title: string;
    description: string;
    backHome: string;
    browseProjects: string;
  };
}
