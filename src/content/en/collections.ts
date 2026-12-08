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
    id: "ai-strategy-consulting",
    title: "AI Strategy & Consulting",
    icon: "compass",
    summary:
      "Executive roadmaps aligning Generative AI adoption with measurable commercial objectives, operational readiness, and governance.",
    bullets: ["AI readiness audits", "Use-case prioritization", "ROI-focused roadmaps"],
    ctaLabel: "Request Strategy Consultation",
    contactSubject: "AI Strategy & Consulting Inquiry",
    accent: "primary",
    status: "published",
  },
  {
    id: "generative-ai-solutions",
    title: "Generative AI Solutions",
    icon: "sparkles",
    summary:
      "Custom LLM-powered applications, multimodal pipelines, and software products engineered with React, TypeScript, Python, and modern APIs.",
    bullets: ["LLM & Vision pipelines", "React, TypeScript & Python", "Production architecture"],
    ctaLabel: "Discuss an AI Solution",
    contactSubject: "Generative AI Solution Inquiry",
    accent: "accent",
    status: "published",
  },
  {
    id: "ai-agents-automation",
    title: "AI Agents & Automation",
    icon: "bot",
    summary:
      "Multi-step intelligent agents and workflow automation connecting business tools, CRMs, e-commerce operations, and APIs.",
    bullets: ["Tool-using AI agents", "Make, n8n & custom APIs", "Human-in-the-loop guardrails"],
    ctaLabel: "Automate Your Workflows",
    contactSubject: "AI Agents & Automation Inquiry",
    accent: "primary",
    status: "published",
  },
  {
    id: "prompt-engineering",
    title: "Prompt Engineering",
    icon: "message-square-code",
    summary:
      "Structured prompt systems, reusable prompt libraries, schema-constrained outputs, and repeatable model evaluation frameworks.",
    bullets: ["Prompt libraries & playbooks", "JSON & schema reliability", "Multi-model routing"],
    ctaLabel: "Optimize Prompt Systems",
    contactSubject: "Prompt Engineering Inquiry",
    accent: "accent",
    status: "published",
  },
  {
    id: "ai-content-creation",
    title: "AI-Powered Content Creation",
    icon: "video",
    summary:
      "Commercial AI visuals, product showcases, ad campaigns, and generative video workflows engineered for brand consistency.",
    bullets: ["AI campaign visuals", "Runway, Kling & Flux pipelines", "Post-production & editing"],
    ctaLabel: "Plan Content Production",
    contactSubject: "AI-Powered Content Creation Inquiry",
    accent: "primary",
    status: "published",
  },
  {
    id: "creative-technology",
    title: "Creative Technology",
    icon: "palette",
    summary:
      "Bridging design systems, interactive web craft, and generative visual tools to elevate brand storytelling and product launches.",
    bullets: ["Visual direction & identity", "Interactive brand platforms", "Generative design systems"],
    ctaLabel: "Explore Creative Tech",
    contactSubject: "Creative Technology Inquiry",
    accent: "accent",
    status: "published",
  },
  {
    id: "digital-business-innovation",
    title: "Digital Business Innovation",
    icon: "workflow",
    summary:
      "Founder-led digital transformation combining e-commerce operations, marketing systems, IT foundations, and AI modernization.",
    bullets: ["E-commerce & digital channels", "Operational modernization", "End-to-end execution"],
    ctaLabel: "Transform Your Business",
    contactSubject: "Digital Business Innovation Inquiry",
    accent: "primary",
    status: "published",
  },
];

// Creative gallery items remain in "draft" until verified local artwork and
// direct per-project Behance URLs are provided. Zero Unsplash URLs permitted.
export const enCreativeGallery: CreativeGalleryItem[] = [
  {
    slug: "rentalmarks",
    title: "RentalMarks",
    category: "generative-design",
    summary: "Brand identity and launch visuals (awaiting verified artwork and Behance project URL).",
    tools: ["Midjourney", "Illustrator"],
    status: "draft",
  },
  {
    slug: "forex-shark",
    title: "Forex Shark",
    category: "generative-design",
    summary: "Financial brand system (awaiting verified artwork and Behance project URL).",
    tools: ["Flux", "After Effects"],
    status: "draft",
  },
  {
    slug: "ad-master",
    title: "Ad-Master",
    category: "ai-advertising",
    summary: "AI-assisted performance ad creatives (awaiting verified artwork and direct URL).",
    tools: ["Midjourney", "CapCut"],
    status: "draft",
  },
  {
    slug: "al-rayan",
    title: "Al-Rayan",
    category: "creative-compositions",
    summary: "Heritage-inspired identity system (awaiting verified artwork and direct URL).",
    tools: ["Midjourney", "Illustrator"],
    status: "draft",
  },
  {
    slug: "relax",
    title: "Relax",
    category: "ai-images",
    summary: "Wellness brand visuals (awaiting verified artwork and direct URL).",
    tools: ["Flux", "Photoshop"],
    status: "draft",
  },
  {
    slug: "al-qadi",
    title: "Al-Qadi",
    category: "creative-compositions",
    summary: "Editorial visual campaign (awaiting verified artwork and direct URL).",
    tools: ["Midjourney", "InDesign"],
    status: "draft",
  },
  {
    slug: "hearty",
    title: "Hearty",
    category: "ai-advertising",
    summary: "Lifestyle brand rollout (awaiting verified artwork and direct URL).",
    tools: ["Midjourney", "Figma"],
    status: "draft",
  },
  {
    slug: "panda-beauty",
    title: "Panda Beauty",
    category: "ai-video",
    summary: "Product visualization campaign (awaiting verified artwork and direct URL).",
    tools: ["Flux", "Kling"],
    status: "draft",
  },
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
  { key: "creative", label: "Creative Lab", path: "/creative" },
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
    title: "Mahmoud Ali — Founder & CEO, Mobile Magic | AI Strategist & Creative Technologist",
    description:
      "Executive bilingual portfolio of Mahmoud Ali: Founder & CEO of Mobile Magic, AI Strategist, Creative Technologist, and Digital Innovation Leader in Cairo, Egypt.",
    ogType: "website",
  },
  projects: {
    title: "Projects & Case Studies — Mahmoud Ali",
    description:
      "Verified AI applications, autonomous agents, and digital transformation case studies by Mahmoud Ali.",
    ogType: "website",
  },
  projectDetail: {
    title: "Case Study — Mahmoud Ali",
    description:
      "Technical architecture, implementation workflow, and verified outcomes for a featured project by Mahmoud Ali.",
    ogType: "article",
  },
  creative: {
    title: "Creative Lab & AI Media — Mahmoud Ali",
    description:
      "Generative AI visual direction, AI advertising, generative design systems, AI video production, and creative technology experiments by Mahmoud Ali.",
    ogType: "website",
  },
  about: {
    title: "About Mahmoud Ali — Founder & CEO, Mobile Magic | AI Strategist",
    description:
      "Multidisciplinary background spanning business administration, entrepreneurship, IT infrastructure, Python engineering, Generative AI, and creative technology.",
    ogType: "profile",
  },
  contact: {
    title: "Contact Mahmoud Ali — AI Strategy, Automation & Creative Technology",
    description:
      "Start a conversation with Mahmoud Ali for AI strategy, Generative AI solutions, automation agents, creative technology, or digital business innovation.",
    ogType: "website",
  },
  notFound: {
    title: "404 — Page Not Found | Mahmoud Ali",
    description: "The requested portfolio page could not be found.",
    ogType: "website",
  },
};
