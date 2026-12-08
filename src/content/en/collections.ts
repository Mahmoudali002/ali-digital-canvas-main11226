import type {
  CertificationRecord,
  CreativeGalleryItem,
  ExperienceRecord,
  NavigationItem,
  RouteKey,
  SeoMeta,
  ServiceRecord,
  SkillGroup,
  SocialProfile,
  TestimonialRecord,
  VideoRecord,
  WorkflowContent,
} from "../types";

export const enExperience: ExperienceRecord[] = [];

export const enSkills: SkillGroup[] = [
  { id: "ai-models", group: "AI & Models", items: ["Gemini", "GPT", "Claude", "LangChain", "Vision AI"], status: "published" },
  { id: "gen-media", group: "Generative Media", items: ["Midjourney", "Runway", "Flux", "Kling", "ComfyUI", "CapCut"], status: "published" },
  { id: "frontend", group: "Frontend", items: ["React", "TypeScript", "Tailwind CSS", "Vite"], status: "published" },
  { id: "backend", group: "Backend", items: ["Node.js", "Express", "Python", "PostgreSQL"], status: "published" },
  { id: "cloud", group: "Cloud & DevOps", items: ["Firebase", "Supabase", "Docker", "GitHub"], status: "published" },
];

// Certifications remain in "draft" until official verification URLs are attached.
export const enCertifications: CertificationRecord[] = [
  {
    id: "oci-genai-2024",
    title: "Generative AI Professional (OCI 2024)",
    organization: "Oracle",
    year: "2024",
    status: "draft",
  },
  {
    id: "ms-ai-900",
    title: "Microsoft Certified: AI Fundamentals",
    organization: "Microsoft",
    year: "2024",
    status: "draft",
  },
  {
    id: "ms-az-900",
    title: "Microsoft Certified: Azure Fundamentals",
    organization: "Microsoft",
    year: "2023",
    status: "draft",
  },
  {
    id: "dlai-prompt-eng",
    title: "Prompt Engineering — DeepLearning.AI",
    organization: "DeepLearning.AI",
    year: "2023",
    status: "draft",
  },
];

export const enServices: ServiceRecord[] = [
  {
    id: "ai-applications",
    title: "AI Applications",
    icon: "sparkles",
    summary: "Custom AI-powered software and web applications engineered for reliability.",
    bullets: ["React + TypeScript + Node", "LLM orchestration", "Structured pipelines"],
    accent: "violet",
    span: "md:col-span-2",
    status: "published",
  },
  {
    id: "ai-agents",
    title: "AI Agents",
    icon: "bot",
    summary: "Workflow-driven agents built with Gemini, GPT, Claude, and LangChain.",
    bullets: ["Multi-step reasoning", "Tool integration", "Guardrails & validation"],
    accent: "cyan",
    status: "published",
  },
  {
    id: "ai-video",
    title: "AI Video Production",
    icon: "video",
    summary: "Commercials, product showcases, and motion visuals produced with generative AI.",
    bullets: ["Runway • Kling • Flux", "Storyboarding", "Post & editing"],
    accent: "violet",
    status: "published",
  },
  {
    id: "creative-ai",
    title: "Creative AI Design",
    icon: "palette",
    summary: "Brand identity exploration, packaging concepts, and product visualization.",
    bullets: ["Midjourney • ComfyUI", "Campaign systems", "Visual direction"],
    accent: "cyan",
    span: "md:col-span-2",
    status: "published",
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering",
    icon: "message-square-code",
    summary: "Systematic prompt design, reusable libraries, and repeatable evaluation.",
    bullets: ["Prompt libraries", "Structured outputs", "Model routing"],
    accent: "violet",
    status: "published",
  },
  {
    id: "automation-systems",
    title: "Automation Systems",
    icon: "workflow",
    summary: "Business, e-commerce, marketing, and content automation workflows.",
    bullets: ["Zapier • Make • n8n", "API integrations", "Operational efficiency"],
    accent: "cyan",
    status: "published",
  },
];

// Creative gallery items remain in "draft" until verified local artwork and
// direct per-project Behance URLs are provided. Zero Unsplash URLs permitted.
export const enCreativeGallery: CreativeGalleryItem[] = [
  { slug: "rentalmarks", title: "RentalMarks", category: "Creative AI", summary: "Brand identity and launch visuals (awaiting verified artwork and Behance project URL).", tools: ["Midjourney", "Illustrator"], status: "draft" },
  { slug: "forex-shark", title: "Forex Shark", category: "Creative AI", summary: "Financial brand system (awaiting verified artwork and Behance project URL).", tools: ["Flux", "After Effects"], status: "draft" },
  { slug: "ad-master", title: "Ad-Master", category: "Creative AI", summary: "AI-assisted performance ad creatives (awaiting verified artwork and direct URL).", tools: ["Midjourney", "CapCut"], status: "draft" },
  { slug: "al-rayan", title: "Al-Rayan", category: "Creative AI", summary: "Heritage-inspired identity system (awaiting verified artwork and direct URL).", tools: ["Midjourney", "Illustrator"], status: "draft" },
  { slug: "relax", title: "Relax", category: "Creative AI", summary: "Wellness brand visuals (awaiting verified artwork and direct URL).", tools: ["Flux", "Photoshop"], status: "draft" },
  { slug: "al-qadi", title: "Al-Qadi", category: "Creative AI", summary: "Editorial visual campaign (awaiting verified artwork and direct URL).", tools: ["Midjourney", "InDesign"], status: "draft" },
  { slug: "hearty", title: "Hearty", category: "Creative AI", summary: "Lifestyle brand rollout (awaiting verified artwork and direct URL).", tools: ["Midjourney", "Figma"], status: "draft" },
  { slug: "panda-beauty", title: "Panda Beauty", category: "Creative AI", summary: "Product visualization campaign (awaiting verified artwork and direct URL).", tools: ["Flux", "Kling"], status: "draft" },
];

// Concrete YouTube video IDs from Mahmoud Ali's channel (@MahmoudAli-002),
// stripped of tracking ?si= parameters and free of Unsplash fallback URLs.
export const enVideos: VideoRecord[] = [
  { id: "9jLoij3DZXQ", title: "AI for Creative Professionals", type: "Podcast", url: "https://www.youtube.com/watch?v=9jLoij3DZXQ", status: "published" },
  { id: "LKXknw-pTTM", title: "Brand Development Process", type: "YouTube", url: "https://www.youtube.com/watch?v=LKXknw-pTTM", status: "published" },
  { id: "fZUSpuskDxM", title: "Tech Launch Campaign", type: "Marketing", url: "https://www.youtube.com/watch?v=fZUSpuskDxM", status: "published" },
  { id: "C_jE0FHW6ZQ", title: "Future of AI in Marketing", type: "Podcast", url: "https://www.youtube.com/watch?v=C_jE0FHW6ZQ", status: "published" },
  { id: "Huug1df6Xq8", title: "AI Short — Design Process", type: "Short", url: "https://www.youtube.com/shorts/Huug1df6Xq8", status: "published" },
  { id: "YDLYVIZwk4M", title: "AI Short — Brand Reveal", type: "Short", url: "https://www.youtube.com/shorts/YDLYVIZwk4M", status: "published" },
];

export const enTestimonials: TestimonialRecord[] = [];

export const enSocials: SocialProfile[] = [
  { id: "github", name: "GitHub", url: "https://github.com/mahmoudali002", icon: "github" },
  { id: "linkedin", name: "LinkedIn", url: "https://linkedin.com/in/mahmoudali002", icon: "linkedin" },
  { id: "youtube", name: "YouTube", url: "https://www.youtube.com/@MahmoudAli-002", icon: "youtube" },
  { id: "behance", name: "Behance", url: "https://www.behance.net/mahmoudali002", icon: "behance" },
  { id: "instagram", name: "Instagram", url: "https://instagram.com/mahmoudali002", icon: "instagram" },
  { id: "email", name: "Email", url: "mailto:mahmoudali002@gmail.com", icon: "mail" },
];

export const enNavigation: NavigationItem[] = [
  { key: "home", label: "Home", path: "/" },
  { key: "projects", label: "Projects", path: "/projects" },
  { key: "creative", label: "Creative", path: "/creative" },
  { key: "about", label: "About", path: "/about" },
  { key: "contact", label: "Contact", path: "/contact" },
];

export const enWorkflows: WorkflowContent = {
  aiWorkflow: [
    "Idea",
    "Research",
    "Prompt Engineering",
    "Generation",
    "Automation",
    "Deployment",
    "Optimization",
    "Business Results",
  ],
  creativePipeline: [
    "Research",
    "Concept",
    "Prompt Design",
    "Image Generation",
    "Video Animation",
    "Editing",
    "Final Delivery",
  ],
};

export const enSeo: Record<RouteKey, SeoMeta> = {
  home: {
    title: "Mahmoud Ali — Generative AI Engineer & Creative Technologist",
    description:
      "Bilingual portfolio of Mahmoud Ali: AI applications, intelligent agents, workflow automation, and creative AI production.",
    ogType: "website",
  },
  projects: {
    title: "Projects & Case Studies — Mahmoud Ali",
    description:
      "Verified AI applications, autonomous agents, and engineering case studies by Mahmoud Ali.",
    ogType: "website",
  },
  projectDetail: {
    title: "Case Study — Mahmoud Ali",
    description:
      "Technical architecture, workflow, and documented outcomes for a featured project by Mahmoud Ali.",
    ogType: "article",
  },
  creative: {
    title: "Creative AI & Media — Mahmoud Ali",
    description:
      "AI-assisted brand visual systems, campaigns, and YouTube media by Mahmoud Ali.",
    ogType: "website",
  },
  about: {
    title: "About — Mahmoud Ali",
    description:
      "Background, engineering pillars, technical stack, and verified credentials of Mahmoud Ali in Cairo, Egypt.",
    ogType: "profile",
  },
  contact: {
    title: "Contact — Mahmoud Ali",
    description:
      "Get in touch with Mahmoud Ali for AI engineering, workflow automation, and creative technology projects.",
    ogType: "website",
  },
  notFound: {
    title: "404 — Page Not Found | Mahmoud Ali",
    description: "The requested portfolio page could not be found.",
    ogType: "website",
  },
};
