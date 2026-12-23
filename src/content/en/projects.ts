import type { ProjectRecord } from "../types";

// Only records with status "published" are rendered on public routes.
export const enProjects: ProjectRecord[] = [
  {
    "slug": "photoshop-mcp-automation",
    "caseStudySlug": "photoshop-mcp-automation",
    "title": "Fully automated Photoshop production",
    "role": "Automation build and team training",
    "summary": "Connecting Adobe Photoshop MCP to Google Antigravity: the team gives the commands and execution happens inside Photoshop, so days of work finish in hours.",
    "category": "ai-agents",
    "status": "published",
    "featured": true,
    "stack": ["Google Antigravity", "Adobe Photoshop MCP"],
    "coverImage": {
      "src": "/images/projects/photoshop-mcp-automation.svg",
      "alt": "Diagram: Google Antigravity to Photoshop MCP to the final files",
      "width": 1200,
      "height": 630
    },
    "extraLinks": []
  },
  {
    "slug": "mobile-magic-store",
    "caseStudySlug": "mobile-magic-store",
    "title": "Mobile Magic",
    "role": "Founder & CEO",
    "summary": "Built the store and ran all of its marketing from scratch: the pages, the content and the paid campaigns.",
    "category": "digital-marketing",
    "status": "published",
    "featured": true,
    "stack": [],
    "extraLinks": [
      {
        "label": "Facebook",
        "href": "https://www.facebook.com/mobilemagic74"
      },
      {
        "label": "Google Maps",
        "href": "https://maps.app.goo.gl/5snnHYwzsa3NAAB29"
      },
      {
        "label": "Amazon",
        "href": "https://www.amazon.eg/s?me=a223blggsax7pc"
      }
    ]
  },
  {
    "slug": "haircare-page",
    "caseStudySlug": "haircare-page",
    "title": "3ae2a Hanem",
    "role": "Marketing & Content",
    "summary": "Took over a page that had stalled and rebuilt it with content and paid campaigns: from 11K to 41K followers, with sales up 150-200%.",
    "category": "digital-marketing",
    "status": "published",
    "featured": true,
    "stack": [],
    "extraLinks": [
      {
        "label": "Facebook",
        "href": "https://www.facebook.com/3ae2ahanem"
      }
    ]
  },
  {
    "slug": "elqady-mattresses",
    "caseStudySlug": "elqady-mattresses",
    "title": "ElQady Mattresses",
    "role": "Digital Marketing",
    "summary": "A mattress brand with a showroom in Hadayek Helwan that had gone completely quiet: a week to ten days with no orders at all.",
    "category": "digital-marketing",
    "status": "published",
    "featured": true,
    "stack": [],
    "extraLinks": [
      {
        "label": "Facebook",
        "href": "https://www.facebook.com/people/%D8%A7%D9%84%D9%82%D8%A7%D8%B6%D9%8A-%D9%84%D9%84%D9%85%D8%B1%D8%A7%D8%AA%D8%A8-ElQady/61564932592955/"
      }
    ]
  },
  {
    "slug": "admaster-page",
    "caseStudySlug": "admaster-page",
    "title": "AdMaster",
    "role": "Content & Marketing",
    "summary": "An advertising and marketing page he built himself: regular marketing tips, with his services marketed through it. It reached 3.8K followers.",
    "category": "digital-marketing",
    "status": "published",
    "featured": true,
    "stack": [],
    "coverImage": {
      "src": "/images/projects/admaster-facebook-page.webp",
      "alt": "The AdMaster Facebook page",
      "width": 1080,
      "height": 430
    }
  },
  {
    "slug": "ai-product-ad-cgi",
    "title": "AI Product Ad (CGI)",
    "role": "AI video production",
    "summary": "A product ad built entirely with AI: Flux visuals and Kling motion, with no film crew and no studio.",
    "category": "digital-marketing",
    "status": "published",
    "featured": false,
    "stack": ["Flux", "Kling AI", "CapCut"],
    "extraLinks": [
      {
        "label": "YouTube",
        "href": "https://www.youtube.com/shorts/3R4WQkKAD2U"
      }
    ]
  },
  {
    "slug": "mobile-magic-ecommerce",
    "title": "The Mobile Magic online store",
    "role": "Build and development",
    "summary": "A complete online store for the Mobile Magic inventory: a category catalogue with phone-model filtering, a cart, and a cash-on-delivery checkout.",
    "result": "A demo build connected from browsing to checkout, not officially launched yet.",
    "category": "web-development",
    "status": "published",
    "featured": true,
    "stack": ["React", "Supabase", "Cloudflare Pages"],
    "links": { "liveDemo": "https://mobile-magic-store.pages.dev/" },
    "extraLinks": [{ "label": "Live store", "href": "https://mobile-magic-store.pages.dev/" }],
    "caseStudySlug": "mobile-magic-ecommerce"
  },
  {
    "slug": "portfolio-platform",
    "caseStudySlug": "portfolio-platform",
    "featured": false,
    "title": "This Portfolio",
    "role": "Development",
    "summary": "A bilingual Arabic and English site built with React and TypeScript, with full RTL support and an automated test suite.",
    "result": "Live on GitHub Pages with every page reachable directly.",
    "category": "web-development",
    "status": "published",
    
    "stack": [
      "React",
      "TypeScript"
    ],
    "extraLinks": [
      {
        "label": "Live site",
        "href": "https://mahmoudali002.github.io/ali-digital-canvas-main11226/"
      },
      {
        "label": "GitHub",
        "href": "https://github.com/Mahmoudali002/ali-digital-canvas-main11226"
      }
    ]
  },
  {
    "slug": "mobile-magic",
    "title": "Mobile Magic",
    "summary": "Draft e-commerce and AI-assisted digital transformation case study awaiting approved documentation and verified business evidence.",
    "category": "ai-applications",
    "status": "draft",
    "featured": false,
    "stack": [
      "E-Commerce",
      "AI Content Workflows",
      "Automation"
    ],
    "caseStudySlug": "mobile-magic"
  },
  {
    "slug": "video-generation-with-vision-ai",
    "title": "Video Generation with Vision AI",
    "summary": "Experimental pipeline prototype awaiting repository link and verified demo media.",
    "category": "ai-applications",
    "status": "prototype",
    "featured": false,
    "stack": [
      "Vision AI",
      "Runway",
      "Node.js",
      "React"
    ]
  },
  {
    "slug": "content-strategist-agent",
    "title": "Content Strategist Agent",
    "summary": "Consolidated agent prototype awaiting verified stack confirmation and repository URL.",
    "category": "ai-agents",
    "status": "prototype",
    "featured": false,
    "stack": [
      "LangChain",
      "Gemini"
    ]
  },
  {
    "slug": "captioncraft-ai",
    "title": "CaptionCraft AI",
    "summary": "Caption generation prototype awaiting verified repository and live preview link.",
    "category": "ai-applications",
    "status": "prototype",
    "featured": false,
    "stack": [
      "Gemini",
      "React",
      "Tailwind CSS"
    ]
  },
  {
    "slug": "promptpack",
    "title": "PromptPack",
    "summary": "Prompt library prototype awaiting verified repository URL and screenshots.",
    "category": "ai-applications",
    "status": "prototype",
    "featured": false,
    "stack": [
      "React",
      "TypeScript"
    ]
  },
  {
    "slug": "smart-proposal-builder",
    "title": "Smart Proposal Builder",
    "summary": "Proposal automation prototype awaiting verification and real UI screenshots.",
    "category": "ai-applications",
    "status": "prototype",
    "featured": false,
    "stack": [
      "React",
      "Node.js"
    ]
  },
  {
    "slug": "ai-video-script-generator",
    "title": "AI Video Script Generator",
    "summary": "Concept entry held off public routes until implemented and verified.",
    "category": "ai-applications",
    "status": "concept",
    "featured": false,
    "stack": [
      "Claude",
      "Node.js"
    ]
  },
  {
    "slug": "brand-assistant",
    "title": "Brand Assistant",
    "summary": "Concept entry held off public routes until implemented and verified.",
    "category": "ai-agents",
    "status": "concept",
    "featured": false,
    "stack": [
      "LLM",
      "Vector Search"
    ]
  },
  {
    "slug": "workflow-builder",
    "title": "Workflow Builder",
    "summary": "Concept entry held off public routes until implemented and verified.",
    "category": "ai-agents",
    "status": "concept",
    "featured": false,
    "stack": [
      "TypeScript",
      "LangChain"
    ]
  },
  {
    "slug": "research-assistant",
    "title": "Research Assistant",
    "summary": "Concept entry held off public routes until implemented and verified.",
    "category": "ai-agents",
    "status": "concept",
    "featured": false,
    "stack": [
      "Claude",
      "Playwright"
    ]
  }
];
