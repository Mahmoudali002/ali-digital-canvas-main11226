import type { CaseStudyRecord } from "../types";

export const enCaseStudies: CaseStudyRecord[] = [
  {
    "slug": "mobile-magic",
    "title": "Mobile Magic",
    "shortSummary": "Executive transformation case study template documenting Mobile Magic's brand identity, e-commerce presence, digital marketing, AI content production, automation, and technical implementation — held in draft pending approved evidence.",
    "category": "ai-applications",
    "status": "draft",
    "role": "Founder & CEO",
    "client": "Mobile Magic",
    "objectives": [
      "Document verified business context, brand architecture, and e-commerce storefront execution.",
      "Document actual AI content production and operational automation workflows.",
      "Publish only verified outcomes backed by approved records."
    ],
    "businessProblem": "Draft — awaiting approved documentation of Mobile Magic's baseline commercial, storefront, and content bottlenecks.",
    "proposedSolution": "Draft — awaiting approved documentation of the integrated brand, web, marketing, AI content, and automation execution.",
    "technicalArchitecture": "Draft — awaiting verified storefront architecture, integration stack, and automation architecture diagram.",
    "toolsAndTechnologies": [
      "E-Commerce Architecture",
      "Digital Marketing Systems",
      "AI Content Workflows",
      "Process Automation"
    ],
    "implementationWorkflow": [
      "Business & brand audit",
      "Website & e-commerce storefront implementation",
      "Digital marketing & product presentation alignment",
      "AI content production & automation deployment",
      "Verification of documented outcomes"
    ],
    "screenshots": [],
    "results": [],
    "ecommerceDetails": {
      "businessOverview": "Draft — to be populated with approved background on Mobile Magic's business model, market positioning, and operational scope.",
      "brandIdentity": "Draft — to be populated with documented visual identity standards, positioning voice, and brand asset guidelines.",
      "websiteAndEcommerce": "Draft — to be populated with verified website architecture, storefront UX, catalog structure, and checkout flows.",
      "digitalMarketing": "Draft — to be populated with documented acquisition channels, campaign planning, and audience positioning.",
      "aiContentProduction": "Draft — to be populated with verified AI-assisted product visuals, campaign creatives, and content production pipelines.",
      "automation": "Draft — to be populated with actually deployed operational, marketing, or customer-journey automation workflows.",
      "technicalImplementation": "Draft — to be populated with verified engineering stack, integrations, and operational reliability details.",
      "verifiedOutcomes": []
    }
  }
  ,
  {
    "slug": "mobile-magic-ecommerce",
    "title": "The Mobile Magic online store",
    "shortSummary": "A complete online store for the Mobile Magic inventory: a catalogue split into categories with phone-model filtering, a cart, and a cash-on-delivery checkout.",
    "category": "web-development",
    "status": "published",
    "role": "Build and development",
    "client": "Mobile Magic",
    "objectives": [
      "Build a complete online store with an Arabic interface.",
      "A catalogue that takes a customer to the product that fits their phone model.",
      "A buying path that suits the Egyptian market, with cash on delivery."
    ],
    "businessProblem": "The inventory lives in the shop and on ready-made sales channels. What was missing is a store of its own that shows the full catalogue and takes the order directly.",
    "proposedSolution": "A React storefront: a home page, a catalogue split into categories, search and filtering by category, brand and price, a phone-model picker, a wishlist and a cart, a separate page for every product, and a checkout across Egypt governorates with cash on delivery.",
    "technicalArchitecture": "A React front end, a Supabase data layer, and hosting on Cloudflare Pages.",
    "toolsAndTechnologies": ["React", "TypeScript", "Supabase", "Cloudflare Pages"],
    "implementationWorkflow": [
      "Building the interface and the home page",
      "The catalogue, categories and model filtering",
      "Product page, specifications and reviews",
      "Cart and checkout",
      "Cash on delivery and the WhatsApp confirmation page"
    ],
    "results": [
      "The path is connected from browsing through to the checkout page.",
      "The store is a demo build and has not been officially launched."
    ],
    "links": {
      "liveDemo": "https://mobile-magic-store.pages.dev/"
    },
    "liveDemoLabel": "Visit the store",
    "relatedSlugs": ["portfolio-platform", "mobile-magic-store"]
  },
  {
    "slug": "mobile-magic-store",
    "title": "Mobile Magic",
    "shortSummary": "A mobile accessories store started from nothing: the name and identity, the pages on Facebook, Instagram and TikTok, the content, the paid campaigns, and a presence on Amazon Egypt and Google Maps.",
    "category": "digital-marketing",
    "status": "published",
    "role": "Founder & CEO",
    "client": "Mobile Magic",
    "objectives": [
      "Build a complete commercial presence from nothing.",
      "Run the store and its sales alongside the marketing.",
      "Tie the digital channels to daily orders."
    ],
    "businessProblem": "Starting from nothing: no pages, no content and no campaigns, and a store that needed a digital presence reaching someone looking for original accessories.",
    "proposedSolution": "Building the brand and the pages on Facebook, Instagram and TikTok, producing the content, running the paid campaigns, and operating sales channels on Amazon Egypt and Google Maps.",
    "toolsAndTechnologies": ["Facebook", "Instagram", "TikTok", "Amazon Egypt", "Google Maps"],
    "implementationWorkflow": [
      "Building the identity and the pages",
      "Producing product content",
      "Running the paid campaigns",
      "Operating the sales channels",
      "Following the orders"
    ],
    "results": [],
    "relatedSlugs": ["mobile-magic-ecommerce", "haircare-page", "elqady-mattresses"]
  },
  {
    "slug": "haircare-page",
    "title": "3ae2a Hanem",
    "shortSummary": "A hair-care products page taken over and run for close to two years: content, paid campaigns, and the sales that followed.",
    "category": "digital-marketing",
    "status": "published",
    "role": "Marketing & Content",
    "objectives": [
      "Bring a nearly stalled page back to work.",
      "Build a regular product content flow.",
      "Run paid campaigns on the products."
    ],
    "businessProblem": "A page that had nearly stopped, with no regular content and no campaigns, and its sales stopped with it.",
    "proposedSolution": "Running the content and the paid campaigns on the page products for close to two years.",
    "toolsAndTechnologies": ["Facebook", "Meta Ads"],
    "implementationWorkflow": ["Reading the state of the page", "A product content plan", "Paid campaigns", "Following performance"],
    "results": [
      "The page grew from 11,000 to 41,000 followers.",
      "Sales rose 150–200% over the period of running the page and its campaigns."
    ],
    "relatedSlugs": ["elqady-mattresses", "mobile-magic-store"]
  },
  {
    "slug": "elqady-mattresses",
    "title": "ElQady Mattresses",
    "shortSummary": "A mattress brand with a showroom in Hadayek Helwan, in complete stagnation: a week to ten days with no order.",
    "category": "digital-marketing",
    "status": "published",
    "role": "Digital Marketing",
    "objectives": [
      "Bring orders back to a showroom that had lost them.",
      "Build a digital presence for the brand beside the showroom."
    ],
    "businessProblem": "A mattress showroom in Hadayek Helwan where a week to ten days could pass with no order at all. The product was not the problem: the showroom was there and so was the neighbourhood, but nobody in the area was seeing it.",
    "proposedSolution": "Digital marketing built on the area itself: read the audience that buys mattresses in Helwan, produce content that shows the product and explains the difference between the ranges, run paid campaigns on Facebook and Meta Ads to that same audience, and follow the orders day by day so it is clear which campaign brings an order and which spends without one.",
    "toolsAndTechnologies": ["Facebook", "Meta Ads"],
    "implementationWorkflow": ["Reading the market and the audience", "A product content plan", "Paid campaigns on Facebook and Meta Ads", "Following the orders day by day", "Optimising the campaigns toward what produces"],
    "results": [
      "The showroom went from a week to ten days with no order at all, to 3–4 orders a day.",
      "The brand gained a digital presence beside the showroom, reaching the area it sells in."
    ],
    "relatedSlugs": ["haircare-page", "mobile-magic-store"]
  },
  {
    "slug": "portfolio-platform",
    "title": "This portfolio platform",
    "shortSummary": "A bilingual Arabic and English site built with React and TypeScript, with full RTL support and automated tests.",
    "category": "web-development",
    "status": "published",
    "role": "Development",
    "objectives": [
      "A bilingual platform that shows the work in Arabic and English.",
      "Every page opens directly from its own link.",
      "Tests that protect what was built on every change."
    ],
    "businessProblem": "A static profile page is not enough to show the work in Arabic and English, or to keep publishing.",
    "proposedSolution": "A React and TypeScript platform with full right-to-left support, automated tests, and deployment on GitHub Pages.",
    "toolsAndTechnologies": ["React", "TypeScript", "Vite", "GitHub Pages"],
    "implementationWorkflow": ["Building the bilingual interface", "Right-to-left support", "Automated tests", "Deploying to GitHub Pages"],
    "results": ["Live on GitHub Pages with every page reachable directly."],
    "relatedSlugs": ["mobile-magic-ecommerce"]
  }
];
