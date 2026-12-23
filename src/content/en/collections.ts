import type {
  CertificationRecord,
  FaqItemRecord,
  CreativeGalleryItem,
  EducationRecord,
  ExperienceRecord,
  LanguageRecord,
  NavigationItem,
  RouteKey,
  SeoMeta,
  ServiceOfferRecord,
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
    "title": "Oracle Cloud Infrastructure 2024 Generative AI Certified Professional",
    "organization": "Oracle",
    "year": "2024",
    "status": "published"
  },
  {
    "id": "prompt-engineering-training",
    "title": "Instructor, AI training course on Prompt Engineering",
    "status": "published"
  }
];

export const enServiceOffers: ServiceOfferRecord[] = [
  {
    "id": "ai-diagnostic",
    "title": "AI diagnostic and roadmap",
    "summary": "A practical review of how your company works that shows where AI saves real time or cost, and ends with an executable roadmap instead of random tool trials.",
    "audience": "For a company that wants to know where to start before spending on tools.",
    "priceFrom": "EGP 12,000",
    "duration": "Two to three weeks",
    "steps": [
      "A diagnostic session with you and your operations team, reviewing current processes and tools.",
      "Identifying three to five use cases in numbers: the time and cost each one saves.",
      "Delivering a written roadmap: the first automation, the tools needed, the expected monthly cost, and a success measure for each step."
    ],
    "icon": "compass",
    "status": "published"
  },
  {
    "id": "automation-build",
    "title": "Automation and tool building",
    "summary": "Building the first system that actually runs: replies to enquiries, customer follow-up or invoicing, working on your real data.",
    "audience": "For a company with a clear process that eats time every day.",
    "priceFrom": "EGP 25,000",
    "duration": "Three to six weeks",
    "steps": [
      "Choosing the first process: replies to enquiries, customer follow-up, or invoicing.",
      "Building the workflow and testing it on your real data for a week.",
      "Handover with documentation, a two-hour team training, and one month of follow-up."
    ],
    "note": "Tool and hosting costs are separate, usually USD 30 to 60 a month.",
    "icon": "workflow",
    "status": "published"
  },
  {
    "id": "team-training",
    "title": "Team training",
    "summary": "A hands-on workshop where each participant builds a workflow on a real task of their own, so the team leaves with something that runs the week after.",
    "audience": "For a team that needs to use AI in daily work safely.",
    "priceFrom": "EGP 18,000",
    "duration": "One day or three sessions",
    "steps": [
      "Agreeing the department and the processes the team will work on.",
      "A hands-on workshop where each participant builds a workflow on a real task of their own.",
      "An internal usage guide, and a follow-up session two weeks later."
    ],
    "note": "Up to 20 participants. A full day is EGP 30,000.",
    "icon": "bot",
    "status": "published"
  }
];

export const enFaqItems: FaqItemRecord[] = [
  {
    "id": "cost-and-time",
    "question": "What does it cost and how long does it take?",
    "answer": "The diagnostic starts at EGP 12,000 and takes two to three weeks. Automation builds start at EGP 25,000 and take three to six weeks. Team training starts at EGP 18,000 and runs for one day. Prices exclude tax, and 50% is paid upfront.",
    "status": "published"
  },
  {
    "id": "technical-team",
    "question": "Do I need a technical team or existing infrastructure?",
    "answer": "No. The work starts from your processes, not from technology. If you have a technical team we work with them; if not, I prepare everything and hand it over documented and ready to run.",
    "status": "published"
  },
  {
    "id": "existing-tools",
    "question": "Do you work on my current tools or replace them?",
    "answer": "I start with what you already use: Excel, WhatsApp, Google Sheets, and whatever CRM you run. I only replace a tool when the tool itself is the problem, and I explain why before changing anything.",
    "status": "published"
  },
  {
    "id": "what-i-need",
    "question": "What do you need from me to start?",
    "answer": "One session with you, a description of the process that eats your time, and access to real data or a sample of it. Nothing technical is required from you.",
    "status": "published"
  },
  {
    "id": "after-delivery",
    "question": "What happens after delivery if the tool does not work?",
    "answer": "Every delivery carries a success measure agreed at the start. During the follow-up month included in the offer, fixing it is on me. If the measure is not met, we go back to the previous step and fix it.",
    "status": "published"
  },
  {
    "id": "vs-large-company",
    "question": "What is different from a large company?",
    "answer": "A large company hands you a team and a big project. I build the first tool myself, so it starts small and grows by the numbers, and everything delivered is documented so you can continue without me.",
    "status": "published"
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
      "slug": "generative-pattern",
      "title": "Generative Geometric Pattern System",
      "category": "generative-design",
      "summary": "A pattern built from a rule rather than drawn by hand: three lattices stacked at different scales, each cell holding two arcs that join across cell borders into long flowing lines. A fixed seed sets the arc directions and the point of light, mirrored across both axes, with the gold gathering around one point.",
      "tools": [
        "Generative code",
        "SVG",
        "Node.js"
      ],
      "coverImage": {
        "src": "/images/creative/generative-pattern.webp",
        "alt": "Generative geometric pattern of interlocking arcs and gold on navy",
        "width": 1600,
        "height": 1600
      },
      "status": "published"
    },
  {
    "slug": "generative-logo-system",
    "title": "Generative Logo System — States From One Rule",
    "category": "generative-design",
    "summary": "The mark isn't drawn, it's derived from one rule: a regular polygon whose vertices are joined at a fixed stride, which turns it into a star polygon, with a gold ring at a fixed ratio inside every state and a gold dot on every vertex. One parameter moves, the vertex count and the stride, and that is what produces the different states on the same sheet while every state stays in the same family.",
    "tools": [
      "Generative code",
      "SVG",
      "Node.js"
    ],
    "coverImage": {
      "src": "/images/creative/generative-logo-system.webp",
      "alt": "Generative logo sheet with blue star polygons and gold vertices on navy",
      "width": 1600,
      "height": 1600
    },
    "status": "published"
  },
  {
    "slug": "generative-data-poster",
    "title": "Generative Data Poster",
    "category": "generative-design",
    "summary": "Every dimension, colour and movement is calculated from a data file, not drawn by hand: each value turns one arc around a ring, the arc's weight and colour come from that same value, the central aperture's radius comes from the series total, and the bar heights below come from a second series. There are no numerals and no labels on the poster; the shape is the statement.",
    "tools": [
      "Generative code",
      "Data visualisation",
      "SVG"
    ],
    "coverImage": {
      "src": "/images/creative/generative-data-poster.webp",
      "alt": "Generative data poster with blue and gold measurement rings and bars on navy",
      "width": 1600,
      "height": 1600
    },
    "status": "published"
  },
{
    "slug": "cinematic-ai-motion",
    "title": "Cinematic AI Motion Scenes — Generative Animation",
    "category": "ai-video",
    "summary": "AI-generated motion scenes for product and brand storytelling, built with Flux, Midjourney, Runway and Kling.",
    "tools": [
      "Flux AI",
      "Midjourney",
      "Runway ML",
      "Kling",
      "Helio AI",
      "CapCut"
    ],
    "coverImage": {
      "src": "/images/creative/cinematic-ai-motion.webp",
      "alt": "Cover artwork for Cinematic AI Motion Scenes — Generative Animation on Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/223687537/Cinematic-AI-Motion-Scenes-Generative-Animation",
    "status": "published"
  },
  {
    "slug": "ai-product-ads",
    "title": "AI-Generated Product Ads (Real + AI Hybrid)",
    "category": "ai-advertising",
    "summary": "Product video ads that pair real photography with AI enhancement, motion and editing.",
    "tools": [
      "Flux AI",
      "Midjourney",
      "Runway ML",
      "Kling",
      "Haiper",
      "CapCut"
    ],
    "coverImage": {
      "src": "/images/creative/ai-product-ads.webp",
      "alt": "Cover artwork for AI-Generated Product Ads (Real + AI Hybrid) on Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/223685261/AI-Generated-Product-Ads-(Real-AI-Hybrid)",
    "status": "published"
  },
  {
    "slug": "logo-animation",
    "title": "AI-Powered Logo Animation Showcase",
    "category": "ai-video",
    "summary": "Animated logo intros for brands, designed with generative AI and animated with Runway, Kling and Helio AI.",
    "tools": [
      "Runway ML",
      "Kling",
      "Helio AI"
    ],
    "coverImage": {
      "src": "/images/creative/logo-animation.webp",
      "alt": "Cover artwork for AI-Powered Logo Animation Showcase on Behance",
      "width": 1200,
      "height": 750
    },
    "behanceUrl": "https://www.behance.net/gallery/223675647/AI-Powered-Logo-Animation-Showcase",
    "status": "published"
  },
  {
    "slug": "mattress-poster-series",
    "title": "Dreamy Comfort: Mattress Sale Poster Series",
    "category": "ai-advertising",
    "summary": "A series of vertical posters titled MATTRESS SALE. Each one shows a bed in a styled room with a large headline and a text band underneath. The same layout repeats in three colour themes: soft grey, pastel pink and teal.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/mattress-poster-series.webp",
      "alt": "Cover artwork for Dreamy Comfort: Mattress Sale Poster Series on Behance",
      "width": 1200,
      "height": 675
    },
    "behanceUrl": "https://www.behance.net/gallery/222580987/Dreamy-Comfort-Mattress-Sale-Poster-Series",
    "status": "published"
  },
  {
    "slug": "hyperrealistic-mattress-ad",
    "title": "Hyperrealistic Mattress Advertisement Design",
    "category": "ai-advertising",
    "summary": "Photoreal outdoor scenes of a mattress in nature: beside a small pond in an autumn mountain garden, a terrace facing the mountains, and a round daybed at the edge of a pool. Natural light and high detail, with no text or logos.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/hyperrealistic-mattress-ad.webp",
      "alt": "Cover artwork for Hyperrealistic Mattress Advertisement Design on Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/222578795/Hyperrealistic-Mattress-Advertisement-Design",
    "status": "published"
  },
  {
    "slug": "golden-biotin-packaging",
    "title": "Golden Biotin — Elegant Packaging for Hair & Skin Wellness",
    "category": "ai-images",
    "summary": "Dark blue packaging with gold accents for a hair-care line: two pump bottles and a jar, with the Golden Biotin mark on the pack. The background is a night scene with a crescent and glowing lanterns, and the products sit on a reflective surface.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/golden-biotin-packaging.webp",
      "alt": "Cover artwork for Golden Biotin — Elegant Packaging for Hair & Skin Wellness on Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/222577119/Golden-Biotin-Elegant-Packaging-for-Hair-Skin-Wellness",
    "status": "published"
  },
  {
    "slug": "panda-beauty",
    "title": "PANDA Beauty: Harmonizing Nature and Elegant Design",
    "category": "ai-images",
    "summary": "Four yellow containers marked Panda Hair Care on a wooden table, framed by tropical leaves, hanging lanterns and white flowers. The background is a soft green blur with warm light, and the label details stay sharp.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/panda-beauty.webp",
      "alt": "Cover artwork for PANDA Beauty: Harmonizing Nature and Elegant Design on Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/222577081/PANDA-Beauty-Harmonizing-Nature-and-Elegant-Design",
    "status": "published"
  },
  {
    "slug": "cosmic-canopy-banner",
    "title": "Cosmic Canopy: Futuristic Exploration Web Banner",
    "category": "creative-compositions",
    "summary": "Widescreen web banners with an astronaut in a white suit and a glowing visor, standing in a tropical forest among rocks and pink flowers. In some frames a brown bird of prey perches on the hand or on a branch, lit between shade and sun.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/cosmic-canopy-banner.webp",
      "alt": "Cover artwork for Cosmic Canopy: Futuristic Exploration Web Banner on Behance",
      "width": 1200,
      "height": 670
    },
    "behanceUrl": "https://www.behance.net/gallery/222578271/Cosmic-Canopy-Futuristic-Exploration-Web-Banner",
    "status": "published"
  },
  {
    "slug": "ai-art",
    "title": "AI ART",
    "category": "ai-images",
    "summary": "A sunset seen through an arched window: mosque minarets and a dome in the background, with a lit lantern and a plate of dates on the wooden sill in front. Warm tones and an orange sky.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/ai-art.webp",
      "alt": "Cover artwork for AI ART on Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/222058865/AI-ART",
    "status": "published"
  },
];

export const enVideos: VideoRecord[] = [
  {
    "id": "AizSmaWC2Qk",
    "title": "A Full AI Ad Made Without a Film Crew (Arabic)",
    "type": "AI Ad",
    "url": "https://www.youtube.com/watch?v=AizSmaWC2Qk",
    "status": "published"
  },
  {
    "id": "9jLoij3DZXQ",
    "title": "AI-Generated Logo Animation | Forex Shark Brand Intro",
    "type": "Logo Animation",
    "url": "https://www.youtube.com/watch?v=9jLoij3DZXQ",
    "status": "published"
  },
  {
    "id": "LKXknw-pTTM",
    "title": "Ellavem Hair Growth Serum",
    "type": "AI Product Ad",
    "url": "https://www.youtube.com/watch?v=LKXknw-pTTM",
    "status": "published"
  },
  {
    "id": "fZUSpuskDxM",
    "title": "Relax Mattress | AI-Powered Ad Scene",
    "type": "AI Product Ad",
    "url": "https://www.youtube.com/watch?v=fZUSpuskDxM",
    "status": "published"
  },
  {
    "id": "C_jE0FHW6ZQ",
    "title": "AI Logo Design & Animated Intro | Ad-Master Branding",
    "type": "Logo Animation",
    "url": "https://www.youtube.com/watch?v=C_jE0FHW6ZQ",
    "status": "published"
  },
  {
    "id": "Huug1df6Xq8",
    "title": "AI 3D Logo Animation Intro | Al-Qadi Brand Reveal",
    "type": "Logo Animation",
    "url": "https://www.youtube.com/shorts/Huug1df6Xq8",
    "status": "published"
  },
  {
    "id": "YDLYVIZwk4M",
    "title": "Full AI-Enhanced Product Ad | Hair & Skincare Campaign",
    "type": "AI Product Ad",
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
    "key": "services",
    "label": "Services",
    "path": "/services"
  },
  {
    "key": "projects",
    "label": "Projects",
    "path": "/projects"
  },
  {
    "key": "articles",
    "label": "Articles",
    "path": "/articles"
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
    "title": "Mahmoud Ali — AI consulting for small and medium businesses",
    "description": "I help small and medium business owners turn AI into tools that actually work: diagnostic and roadmap, automation and tool building, and team training. Cairo, Egypt.",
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
  "articles": {
    "title": "Articles on automation and AI — Mahmoud Ali",
    "description": "Practical articles for small and medium business owners: AI automation, working out the saving, choosing tools, and training the team.",
    "ogType": "website"
  },
  "articleDetail": {
    "title": "Article — Mahmoud Ali",
    "description": "A practical article on automation and AI in small and medium businesses.",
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
  "services": {
    "title": "Services — Mahmoud Ali",
    "description": "Three services for small and medium businesses: an AI diagnostic and roadmap, automation and tool building, and team training, with starting prices and clear steps.",
    "ogType": "website"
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
