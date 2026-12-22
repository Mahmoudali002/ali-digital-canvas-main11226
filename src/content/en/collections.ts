import type {
  CertificationRecord,
  CreativeGalleryItem,
  EducationRecord,
  ExperienceRecord,
  LanguageRecord,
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

export const enExperience: ExperienceRecord[] = [
  {
    "id": "upwork-prompt-engineer",
    "role": "Prompt Engineer / Generative AI Designer",
    "organization": "Upwork (freelance)",
    "period": "Jan 2024 – Present",
    "location": "Remote, clients worldwide",
    "summary": "Runs prompt engineering and Generative AI design engagements end to end: scope the task with the client, design the prompt system, test the output against their acceptance criteria, and hand over documentation their team can run.",
    "highlights": [
      "Delivers AI training and model-evaluation work for model-development teams: writing and reviewing instructions, and judging model responses against client guidelines.",
      "Keeps delivered prompt sets versioned and documented, so a client can see what changed between versions and rerun a result instead of relying on memory."
    ],
    "status": "published"
  },
  {
    "id": "alhareef-publisher",
    "role": "Co-author & Publisher",
    "organization": "Alhareef.com",
    "period": "Jul 2023 – Present",
    "location": "Remote, global",
    "summary": "Co-writes and publishes the Arabic-language technical articles the publication runs, covering Generative AI and cybersecurity.",
    "highlights": [
      "Built prompt libraries for healthcare, finance and legal topics, so new subject areas could be covered without rebuilding each prompt from scratch.",
      "Built and ran a training program for junior prompt engineers: how to write a prompt, and how to prompt each of the language models."
    ],
    "status": "published"
  },
  {
    "id": "octave-automation",
    "role": "Automation Engineer",
    "organization": "Octave",
    "period": "Oct 2022 – Present",
    "location": "Remote from Egypt. Octave is a digital experience design agency based in Dubai, UAE.",
    "summary": "Defines and executes the automation and AI design strategy, aligned with business goals and user needs.",
    "highlights": [
      "Built a multimodal prompt optimization system for the company's enterprise applications.",
      "Reworked prompts, and the pipelines around them, where complex queries failed.",
      "Built a response filter that checks model output against ethical AI guidelines, a project the team is still developing."
    ],
    "status": "published"
  }
];

export const enEducation: EducationRecord[] = [
  {
    "id": "helwan-bsc-cs",
    "degree": "BSc in Computer Science",
    "institution": "Helwan University, Faculty of Computers and Information (FCI)",
    "period": "2002 – 2007",
    "location": "Cairo, Egypt",
    "status": "published"
  }
];

export const enLanguages: LanguageRecord[] = [
  {
    "id": "arabic",
    "name": "Arabic",
    "level": "Native",
    "status": "published"
  },
  {
    "id": "english",
    "name": "English",
    "level": "Upper-intermediate (B2)",
    "status": "published"
  },
  {
    "id": "german",
    "name": "German",
    "level": "Beginner",
    "status": "published"
  }
];

export const enSkills: SkillGroup[] = [
  {
    "id": "ai-models",
    "group": "AI & Models",
    "items": [
      "Gemini",
      "GPT",
      "Claude",
      "LangChain",
      "Vision AI"
    ],
    "status": "published"
  },
  {
    "id": "gen-media",
    "group": "Generative Media",
    "items": [
      "Midjourney",
      "Runway",
      "Flux",
      "Kling",
      "ComfyUI",
      "CapCut"
    ],
    "status": "published"
  },
  {
    "id": "frontend",
    "group": "Frontend",
    "items": [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vite"
    ],
    "status": "published"
  },
  {
    "id": "backend",
    "group": "Backend",
    "items": [
      "Node.js",
      "Express",
      "Python",
      "PostgreSQL"
    ],
    "status": "published"
  },
  {
    "id": "cloud",
    "group": "Cloud & DevOps",
    "items": [
      "Firebase",
      "Supabase",
      "Docker",
      "GitHub"
    ],
    "status": "published"
  },
  {
    "id": "systems-networks",
    "group": "Systems, networks and security",
    "items": ["Linux and Windows server administration", "Network and system administration", "Docker", "Penetration testing with Kali Linux"],
    "status": "published"
  }
];

export const enCertifications: CertificationRecord[] = [
  {
    "id": "oci-genai-2024",
    "title": "Generative AI Professional (OCI 2024)",
    "organization": "Oracle",
    "year": "2024",
    "status": "draft"
  },
  {
    "id": "ms-ai-900",
    "title": "Microsoft Certified: AI Fundamentals",
    "organization": "Microsoft",
    "year": "2024",
    "status": "draft"
  },
  {
    "id": "ms-az-900",
    "title": "Microsoft Certified: Azure Fundamentals",
    "organization": "Microsoft",
    "year": "2023",
    "status": "draft"
  },
  {
    "id": "dlai-prompt-eng",
    "title": "Prompt Engineering — DeepLearning.AI",
    "organization": "DeepLearning.AI",
    "year": "2023",
    "status": "draft"
  }
];

export const enServices: ServiceRecord[] = [
  {
    "id": "ai-strategy-consulting",
    "title": "AI Strategy & Consulting",
    "icon": "compass",
    "summary": "Executive roadmaps aligning Generative AI adoption with measurable commercial objectives, operational readiness, and governance.",
    "bullets": [
      "AI readiness audits",
      "Use-case prioritization",
      "ROI-focused roadmaps"
    ],
    "ctaLabel": "Request Strategy Consultation",
    "contactSubject": "AI Strategy & Consulting Inquiry",
    "accent": "primary",
    "status": "published"
  },
  {
    "id": "generative-ai-solutions",
    "title": "Generative AI Solutions",
    "icon": "sparkles",
    "summary": "Custom LLM-powered applications, multimodal pipelines, and software products engineered with React, TypeScript, Python, and modern APIs.",
    "bullets": [
      "LLM & Vision pipelines",
      "React, TypeScript & Python",
      "Production architecture"
    ],
    "ctaLabel": "Discuss an AI Solution",
    "contactSubject": "Generative AI Solution Inquiry",
    "accent": "accent",
    "status": "published"
  },
  {
    "id": "ai-agents-automation",
    "title": "AI Agents & Automation",
    "icon": "bot",
    "summary": "Multi-step intelligent agents and workflow automation connecting business tools, CRMs, e-commerce operations, and APIs.",
    "bullets": [
      "Tool-using AI agents",
      "Make, n8n & custom APIs",
      "Human-in-the-loop guardrails"
    ],
    "ctaLabel": "Automate Your Workflows",
    "contactSubject": "AI Agents & Automation Inquiry",
    "accent": "primary",
    "status": "published"
  },
  {
    "id": "prompt-engineering",
    "title": "Prompt Engineering",
    "icon": "message-square-code",
    "summary": "Structured prompt systems, reusable prompt libraries, schema-constrained outputs, and repeatable model evaluation frameworks.",
    "bullets": [
      "Prompt libraries & playbooks",
      "JSON & schema reliability",
      "Multi-model routing"
    ],
    "ctaLabel": "Optimize Prompt Systems",
    "contactSubject": "Prompt Engineering Inquiry",
    "accent": "accent",
    "status": "published"
  },
  {
    "id": "ai-content-creation",
    "title": "AI-Powered Content Creation",
    "icon": "video",
    "summary": "Commercial AI visuals, product showcases, ad campaigns, and generative video workflows engineered for brand consistency.",
    "bullets": [
      "AI campaign visuals",
      "Runway, Kling & Flux pipelines",
      "Post-production & editing"
    ],
    "ctaLabel": "Plan Content Production",
    "contactSubject": "AI-Powered Content Creation Inquiry",
    "accent": "primary",
    "status": "published"
  },
  {
    "id": "creative-technology",
    "title": "Creative Technology",
    "icon": "palette",
    "summary": "Bridging design systems, interactive web craft, and generative visual tools to elevate brand storytelling and product launches.",
    "bullets": [
      "Visual direction & identity",
      "Interactive brand platforms",
      "Generative design systems"
    ],
    "ctaLabel": "Explore Creative Tech",
    "contactSubject": "Creative Technology Inquiry",
    "accent": "accent",
    "status": "published"
  },
  {
    "id": "digital-business-innovation",
    "title": "Digital Business Innovation",
    "icon": "workflow",
    "summary": "Founder-led digital transformation combining e-commerce operations, marketing systems, IT foundations, and AI modernization.",
    "bullets": [
      "E-commerce & digital channels",
      "Operational modernization",
      "End-to-end execution"
    ],
    "ctaLabel": "Transform Your Business",
    "contactSubject": "Digital Business Innovation Inquiry",
    "accent": "primary",
    "status": "published"
  },
  {
    "id": "digital-marketing-management",
    "title": "Digital marketing and page management",
    "icon": "palette",
    "summary": "Running the brand pages from content to paid campaign, on a plan built from the product and the audience.",
    "bullets": ["Product content ready to publish", "Paid campaigns on Facebook and Instagram", "Page management on Facebook, Instagram and TikTok"],
    "ctaLabel": "Ask for a marketing plan",
    "contactSubject": "Digital marketing and page management enquiry",
    "accent": "accent",
    "status": "published"
  },
  {
    "id": "ecommerce-operations",
    "title": "Online stores and digital commerce",
    "icon": "workflow",
    "summary": "Running the store on a ready sales channel or a standalone shop, from product display to the order arriving.",
    "bullets": ["Catalogue setup and product display", "A sales channel on Amazon Egypt", "Connecting the store to the pages and the campaigns"],
    "ctaLabel": "Get your store running",
    "contactSubject": "Online stores and digital commerce enquiry",
    "accent": "primary",
    "status": "published"
  },
  {
    "id": "it-infrastructure",
    "title": "Technical infrastructure and networks",
    "icon": "compass",
    "summary": "Setting up and maintaining the technical base of an office or a shop: servers, networks and machines that keep running.",
    "bullets": ["Linux and Windows server administration", "Network and system administration", "Docker, deployment and operations"],
    "ctaLabel": "Review your technical base",
    "contactSubject": "Technical infrastructure and networks enquiry",
    "accent": "accent",
    "status": "published"
  },
  {
    "id": "web-development",
    "title": "Website building and web development",
    "icon": "message-square-code",
    "summary": "Fast Arabic and English sites on code that can be maintained, with deployment and follow-up.",
    "bullets": ["React and TypeScript", "Full Arabic right-to-left support", "Deploying the site and following it after handover"],
    "ctaLabel": "Build your site",
    "contactSubject": "Website building and web development enquiry",
    "accent": "primary",
    "status": "published"
  }
];

export const enCreativeGallery: CreativeGalleryItem[] = [
  {
    "slug": "rentalmarks",
    "title": "RentalMarks",
    "category": "generative-design",
    "summary": "Brand identity and launch visuals (awaiting verified artwork and Behance project URL).",
    "tools": [
      "Midjourney",
      "Illustrator"
    ],
    "status": "draft"
  },
  {
    "slug": "forex-shark",
    "title": "Forex Shark",
    "category": "generative-design",
    "summary": "Financial brand system (awaiting verified artwork and Behance project URL).",
    "tools": [
      "Flux",
      "After Effects"
    ],
    "status": "draft"
  },
  {
    "slug": "ad-master",
    "title": "Ad-Master",
    "category": "ai-advertising",
    "summary": "AI-assisted performance ad creatives (awaiting verified artwork and direct URL).",
    "tools": [
      "Midjourney",
      "CapCut"
    ],
    "status": "draft"
  },
  {
    "slug": "al-rayan",
    "title": "Al-Rayan",
    "category": "creative-compositions",
    "summary": "Heritage-inspired identity system (awaiting verified artwork and direct URL).",
    "tools": [
      "Midjourney",
      "Illustrator"
    ],
    "status": "draft"
  },
  {
    "slug": "relax",
    "title": "Relax",
    "category": "ai-images",
    "summary": "Wellness brand visuals (awaiting verified artwork and direct URL).",
    "tools": [
      "Flux",
      "Photoshop"
    ],
    "status": "draft"
  },
  {
    "slug": "al-qadi",
    "title": "Al-Qadi",
    "category": "creative-compositions",
    "summary": "Editorial visual campaign (awaiting verified artwork and direct URL).",
    "tools": [
      "Midjourney",
      "InDesign"
    ],
    "status": "draft"
  },
  {
    "slug": "hearty",
    "title": "Hearty",
    "category": "ai-advertising",
    "summary": "Lifestyle brand rollout (awaiting verified artwork and direct URL).",
    "tools": [
      "Midjourney",
      "Figma"
    ],
    "status": "draft"
  },
  {
    "slug": "panda-beauty",
    "title": "Panda Beauty",
    "category": "ai-video",
    "summary": "Product visualization campaign (awaiting verified artwork and direct URL).",
    "tools": [
      "Flux",
      "Kling"
    ],
    "status": "draft"
  }
];

export const enVideos: VideoRecord[] = [
  {
    "id": "9jLoij3DZXQ",
    "title": "AI for Creative Professionals",
    "type": "Podcast",
    "url": "https://www.youtube.com/watch?v=9jLoij3DZXQ",
    "status": "published"
  },
  {
    "id": "LKXknw-pTTM",
    "title": "Brand Development Process",
    "type": "YouTube",
    "url": "https://www.youtube.com/watch?v=LKXknw-pTTM",
    "status": "published"
  },
  {
    "id": "fZUSpuskDxM",
    "title": "Tech Launch Campaign",
    "type": "Marketing",
    "url": "https://www.youtube.com/watch?v=fZUSpuskDxM",
    "status": "published"
  },
  {
    "id": "C_jE0FHW6ZQ",
    "title": "Future of AI in Marketing",
    "type": "Podcast",
    "url": "https://www.youtube.com/watch?v=C_jE0FHW6ZQ",
    "status": "published"
  },
  {
    "id": "Huug1df6Xq8",
    "title": "AI Short — Design Process",
    "type": "Short",
    "url": "https://www.youtube.com/shorts/Huug1df6Xq8",
    "status": "published"
  },
  {
    "id": "YDLYVIZwk4M",
    "title": "AI Short — Brand Reveal",
    "type": "Short",
    "url": "https://www.youtube.com/shorts/YDLYVIZwk4M",
    "status": "published"
  }
];

export const enTestimonials: TestimonialRecord[] = [];

export const enSocials: SocialProfile[] = [
  {
    "id": "github",
    "name": "GitHub",
    "url": "https://github.com/mahmoudali002",
    "icon": "github"
  },
  {
    "id": "linkedin",
    "name": "LinkedIn",
    "url": "https://www.linkedin.com/in/mahmoud-ali-a00990174/",
    "icon": "linkedin"
  },
  {
    "id": "youtube",
    "name": "YouTube",
    "url": "https://www.youtube.com/@MahmoudAli-002",
    "icon": "youtube"
  },
  {
    "id": "behance",
    "name": "Behance",
    "url": "https://www.behance.net/mahmoudali002",
    "icon": "behance"
  },
  {
    "id": "instagram",
    "name": "Instagram",
    "url": "https://instagram.com/mahmoudali002",
    "icon": "instagram"
  },
  {
    "id": "email",
    "name": "Email",
    "url": "mailto:mahmoudali002@gmail.com",
    "icon": "mail"
  }
];

export const enNavigation: NavigationItem[] = [
  {
    "key": "home",
    "label": "Home",
    "path": "/"
  },
  {
    "key": "projects",
    "label": "Projects",
    "path": "/projects"
  },
  {
    "key": "creative",
    "label": "Creative Lab",
    "path": "/creative"
  },
  {
    "key": "about",
    "label": "About",
    "path": "/about"
  },
  {
    "key": "contact",
    "label": "Contact",
    "path": "/contact"
  }
];

export const enWorkflows: WorkflowContent = {
  "aiWorkflow": [
    "Idea",
    "Research",
    "Prompt Engineering",
    "Generation",
    "Automation",
    "Deployment",
    "Optimization",
    "Business Results"
  ],
  "creativePipeline": [
    "Research",
    "Concept",
    "Prompt Design",
    "Image Generation",
    "Video Animation",
    "Editing",
    "Final Delivery"
  ]
};

export const enSeo: Record<RouteKey, SeoMeta> = {
  "home": {
    "title": "Mahmoud Ali — Founder & CEO, Mobile Magic | AI Strategist & Creative Technologist",
    "description": "Executive bilingual portfolio of Mahmoud Ali: Founder & CEO of Mobile Magic, AI Strategist, Creative Technologist, and Digital Innovation Leader in Cairo, Egypt.",
    "ogType": "website"
  },
  "projects": {
    "title": "Projects — Mahmoud Ali",
    "description": "AI systems, automation and digital products built and run by Mahmoud Ali.",
    "ogType": "website"
  },
  "projectDetail": {
    "title": "Case Study — Mahmoud Ali",
    "description": "Technical architecture, implementation workflow, and verified outcomes for a featured project by Mahmoud Ali.",
    "ogType": "article"
  },
  "creative": {
    "title": "Creative Lab & AI Media — Mahmoud Ali",
    "description": "Generative AI visual direction, AI advertising, generative design systems, AI video production, and creative technology experiments by Mahmoud Ali.",
    "ogType": "website"
  },
  "about": {
    "title": "About Mahmoud Ali — Founder & CEO, Mobile Magic | AI Strategist",
    "description": "Multidisciplinary background spanning business administration, entrepreneurship, IT infrastructure, Python engineering, Generative AI, and creative technology.",
    "ogType": "profile"
  },
  "contact": {
    "title": "Contact Mahmoud Ali — AI Strategy, Automation & Creative Technology",
    "description": "Start a conversation with Mahmoud Ali for AI strategy, Generative AI solutions, automation agents, creative technology, or digital business innovation.",
    "ogType": "website"
  },
  "notFound": {
    "title": "404 — Page Not Found | Mahmoud Ali",
    "description": "The requested portfolio page could not be found.",
    "ogType": "website"
  }
};
