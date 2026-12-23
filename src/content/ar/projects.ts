import type { ProjectRecord } from "../types";

// Only records with status "published" are rendered on public routes.
export const arProjects: ProjectRecord[] = [
  {
    "slug": "photoshop-mcp-automation",
    "caseStudySlug": "photoshop-mcp-automation",
    "title": "أتمتة إنتاج فوتوشوب بالكامل",
    "role": "بناء أتمتة وتدريب فريق",
    "summary": "ربط Adobe Photoshop MCP بـGoogle Antigravity: الفريق بيدي الأوامر والتنفيذ بيتم جوه فوتوشوب، واللي كان بياخد أيام بقى بيخلص في ساعات.",
    "category": "ai-agents",
    "status": "published",
    "featured": true,
    "stack": ["Google Antigravity", "Adobe Photoshop MCP"],
    "coverImage": {
      "src": "/images/projects/photoshop-mcp-automation.svg",
      "alt": "رسم توضيحي: Google Antigravity ← Photoshop MCP ← الملفات النهائية",
      "width": 1200,
      "height": 630
    },
    "extraLinks": []
  },
  {
    "slug": "mobile-magic-store",
    "caseStudySlug": "mobile-magic-store",
    "title": "موبايل ماجيك",
    "role": "المؤسس والرئيس التنفيذي",
    "summary": "بنى المتجر وأدار كل التسويق من الصفر: الصفحات والمحتوى والحملات الممولة.",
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
    "role": "تسويق ومحتوى",
    "summary": "استلم صفحة شبه متوقفة وأعاد تشغيلها بالمحتوى والحملات الممولة: من ١١ ألف إلى ٤١ ألف متابع، ومبيعات زادت ١٥٠–٢٠٠٪.",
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
    "title": "القاضي للمراتب",
    "role": "تسويق رقمي",
    "summary": "براند مراتب له معرض في حدائق حلوان، كان في ركود تام: أسبوع لعشرة أيام من غير أوردر.",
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
    "title": "AdMaster - اعلاني",
    "role": "محتوى وتسويق",
    "summary": "صفحة إعلانات وتسويق بناها بنفسه: نصائح تسويق منتظمة، وخدماته التسويقية تُسوَّق من خلالها. وصلت ٣٫٨ ألف متابع.",
    "category": "digital-marketing",
    "status": "published",
    "featured": true,
    "stack": [],
    "coverImage": {
      "src": "/images/projects/admaster-facebook-page.webp",
      "alt": "صفحة AdMaster على فيسبوك",
      "width": 1080,
      "height": 430
    }
  },
  {
    "slug": "ai-product-ad-cgi",
    "title": "إعلان منتج بالـAI (CGI)",
    "role": "إنتاج فيديو بالـAI",
    "summary": "إعلان منتج اتبنى بالكامل بالـAI: صور Flux وحركة Kling، من غير فريق تصوير ولا استوديو.",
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
    "title": "متجر موبايل ماجيك الإلكتروني",
    "role": "بناء وتطوير",
    "summary": "متجر إلكتروني كامل لمخزون موبايل ماجيك: كتالوج بأقسام وفلترة بموديل الموبايل، وسلة، وإتمام طلب بالدفع عند الاستلام.",
    "result": "نسخة تجريبية متصلة من التصفح إلى إتمام الطلب، ولم تُنشر رسميًا بعد.",
    "category": "web-development",
    "status": "published",
    "featured": true,
    "stack": ["React", "Supabase", "Cloudflare Pages"],
    "links": { "liveDemo": "https://mobile-magic-store.pages.dev/" },
    "extraLinks": [{ "label": "الموقع", "href": "https://mobile-magic-store.pages.dev/" }],
    "caseStudySlug": "mobile-magic-ecommerce"
  },
  {
    "slug": "portfolio-platform",
    "caseStudySlug": "portfolio-platform",
    "featured": false,
    "title": "منصة البورتفوليو دي",
    "role": "تطوير",
    "summary": "موقع عربي وإنجليزي مبني بـReact وTypeScript، بدعم RTL كامل واختبارات آلية.",
    "result": "منشور على جيت هاب بيدج، وكل صفحة بتفتح مباشرة.",
    "category": "web-development",
    "status": "published",
    
    "stack": [
      "React",
      "TypeScript"
    ],
    "extraLinks": [
      {
        "label": "الموقع",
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
    "summary": "مسودة دراسة حالة للتحول الرقمي والتجارة الإلكترونية وإنتاج المحتوى بمساعدة الذكاء الاصطناعي — بانتظار اعتماد التوثيق والنتائج الفعلية.",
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
    "summary": "نموذج أولي لمسار توليد فيديو — بانتظار ربط المستودع البرمجي ولقطات العرض الفعلية.",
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
    "summary": "نموذج أولي موحّد لوكيل تخطيط المحتوى — بانتظار تأكيد التقنيات ورابط المستودع البرمجي.",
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
    "summary": "نموذج أولي لتوليد النصوص التسويقية — بانتظار رابط المستودع البرمجي والمعاينة المباشرة.",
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
    "summary": "نموذج أولي لمكتبة أوامر منظّمة — بانتظار رابط المستودع ولقطات الشاشة الحقيقية.",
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
    "summary": "نموذج أولي لأتمتة العروض الفنية — بانتظار التحقق وتوفير لقطات واجهة حقيقية.",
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
    "summary": "تصوّر مبدئي محفوظ خارج المسارات العامة لحين التنفيذ والتحقق.",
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
    "summary": "تصوّر مبدئي محفوظ خارج المسارات العامة لحين التنفيذ والتحقق.",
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
    "summary": "تصوّر مبدئي محفوظ خارج المسارات العامة لحين التنفيذ والتحقق.",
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
    "summary": "تصوّر مبدئي محفوظ خارج المسارات العامة لحين التنفيذ والتحقق.",
    "category": "ai-agents",
    "status": "concept",
    "featured": false,
    "stack": [
      "Claude",
      "Playwright"
    ]
  }
];
