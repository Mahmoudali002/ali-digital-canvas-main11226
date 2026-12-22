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

export const arExperience: ExperienceRecord[] = [
  {
    "id": "upwork-prompt-engineer",
    "role": "مهندس أوامر ومصمم ذكاء اصطناعي توليدي",
    "organization": "Upwork (عمل حر)",
    "period": "يناير ٢٠٢٤ – الآن",
    "location": "عن بعد، عملاء حول العالم",
    "summary": "يدير مشاريع هندسة الأوامر وتصميم الذكاء الاصطناعي التوليدي من البداية للنهاية: تحديد المهمة مع العميل، وتصميم نظام الأوامر، واختبار المخرجات على معايير القبول، وتسليم توثيق يستطيع فريقه تشغيله.",
    "highlights": [
      "ينفّذ أعمال تدريب النماذج وتقييمها لفرق تطوير النماذج: كتابة التعليمات ومراجعتها، والحكم على ردود النماذج وفق إرشادات العميل.",
      "يحفظ مجموعات الأوامر المسلّمة بنظام إصدارات وتوثيق، ليرى العميل ما تغيّر بين الإصدارات ويعيد تشغيل النتيجة بدل الاعتماد على الذاكرة."
    ],
    "status": "published"
  },
  {
    "id": "alhareef-publisher",
    "role": "مؤلف ومشارك في النشر",
    "organization": "Alhareef.com",
    "period": "يوليو ٢٠٢٣ – الآن",
    "location": "عن بعد",
    "summary": "يشارك في كتابة ونشر المقالات التقنية العربية التي يصدرها الموقع، في الذكاء الاصطناعي التوليدي والأمن السيبراني.",
    "highlights": [
      "بنى مكتبات أوامر لموضوعات الرعاية الصحية والمالية والقانونية، حتى تُغطّى موضوعات جديدة دون إعادة بناء كل أمر من الصفر.",
      "بنى وأدار برنامج تدريب لمهندسي الأوامر الجدد: كيف تكتب أمرًا، وكيف توجّه كل نموذج من النماذج اللغوية."
    ],
    "status": "published"
  },
  {
    "id": "octave-automation",
    "role": "مهندس أتمتة",
    "organization": "Octave",
    "period": "أكتوبر ٢٠٢٢ – الآن",
    "location": "عن بعد من مصر. أوكتيف وكالة تصميم تجارب رقمية مقرها دبي، الإمارات.",
    "summary": "يحدّد وينفّذ استراتيجية الأتمتة وتصميم الذكاء الاصطناعي بما يتوافق مع أهداف العمل واحتياجات المستخدم.",
    "highlights": [
      "بنى نظام تحسين أوامر متعدد الوسائط لتطبيقات الشركة.",
      "أعاد بناء الأوامر والمسارات المحيطة بها حيث كانت الاستعلامات المعقدة تفشل.",
      "بنى فلتر ردود يفحص مخرجات النموذج وفق إرشادات الذكاء الاصطناعي الأخلاقي، وهو مشروع لا يزال الفريق يطوّره."
    ],
    "status": "published"
  }
];

export const arEducation: EducationRecord[] = [
  {
    "id": "helwan-bsc-cs",
    "degree": "بكالوريوس علوم الحاسب",
    "institution": "جامعة حلوان، كلية الحاسبات والمعلومات",
    "period": "٢٠٠٢ – ٢٠٠٧",
    "location": "القاهرة، مصر",
    "status": "published"
  }
];

export const arLanguages: LanguageRecord[] = [
  {
    "id": "arabic",
    "name": "العربية",
    "level": "اللغة الأم",
    "status": "published"
  },
  {
    "id": "english",
    "name": "الإنجليزية",
    "level": "متوسط متقدم (B2)",
    "status": "published"
  },
  {
    "id": "german",
    "name": "الألمانية",
    "level": "مبتدئ",
    "status": "published"
  }
];

export const arSkills: SkillGroup[] = [
  {
    "id": "ai-models",
    "group": "الذكاء الاصطناعي والنماذج",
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
    "group": "الوسائط التوليدية",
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
    "group": "تطوير الواجهات الأمامية",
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
    "group": "الأنظمة الخلفية وقواعد البيانات",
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
    "group": "السحابة والتشغيل",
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
    "group": "الأنظمة والشبكات والأمن",
    "items": ["إدارة خوادم لينكس وويندوز", "إدارة الشبكات والأنظمة", "Docker", "اختبار الاختراق بأدوات Kali Linux"],
    "status": "published"
  }
];

export const arCertifications: CertificationRecord[] = [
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

export const arServices: ServiceRecord[] = [
  {
    "id": "ai-strategy-consulting",
    "title": "استراتيجية الذكاء الاصطناعي والاستشارات",
    "icon": "compass",
    "summary": "خرائط طريق تنفيذية تربط تبني الذكاء الاصطناعي التوليدي بالأهداف التجارية والجاهزية التشغيلية والحوكمة العملية.",
    "bullets": [
      "تقييم الجاهزية للذكاء الاصطناعي",
      "تحديد أولويات حالات الاستخدام",
      "خارطة طريق قابلة للتنفيذ"
    ],
    "ctaLabel": "اطلب استشارة استراتيجية",
    "contactSubject": "استفسار حول استراتيجية الذكاء الاصطناعي والاستشارات",
    "accent": "primary",
    "status": "published"
  },
  {
    "id": "generative-ai-solutions",
    "title": "حلول الذكاء الاصطناعي التوليدي",
    "icon": "sparkles",
    "summary": "تطوير تطبيقات ومنتجات رقمية مدعومة بالنماذج اللغوية ومتعددة الوسائط باستخدام React و TypeScript و Python وواجهات API الحديثة.",
    "bullets": [
      "مسارات النماذج اللغوية والبصرية",
      "React و TypeScript و Python",
      "بنية جاهزة للإنتاج"
    ],
    "ctaLabel": "ناقش حلاً بالذكاء الاصطناعي",
    "contactSubject": "استفسار حول حلول الذكاء الاصطناعي التوليدي",
    "accent": "accent",
    "status": "published"
  },
  {
    "id": "ai-agents-automation",
    "title": "وكلاء الذكاء الاصطناعي والأتمتة",
    "icon": "bot",
    "summary": "بناء وكلاء أذكياء متعددي الخطوات وأتمتة سير العمل لربط أدوات الأعمال وأنظمة إدارة العملاء والتجارة الإلكترونية.",
    "bullets": [
      "وكلاء متصلون بالأدوات",
      "Make و n8n وواجهات مخصصة",
      "ضوابط ومراجعة بشرية"
    ],
    "ctaLabel": "أتمت عملياتك الآن",
    "contactSubject": "استفسار حول وكلاء الذكاء الاصطناعي والأتمتة",
    "accent": "primary",
    "status": "published"
  },
  {
    "id": "prompt-engineering",
    "title": "هندسة الأوامر",
    "icon": "message-square-code",
    "summary": "تصميم أنظمة أوامر مهيكلة ومكتبات قابلة لإعادة الاستخدام ومخرجات مضبوطة بمخططات واضحة وتقييم متسق.",
    "bullets": [
      "مكتبات وأدلة الأوامر",
      "مخرجات JSON موثوقة",
      "توجيه متعدد النماذج"
    ],
    "ctaLabel": "طوّر أنظمة الأوامر",
    "contactSubject": "استفسار حول هندسة الأوامر",
    "accent": "accent",
    "status": "published"
  },
  {
    "id": "ai-content-creation",
    "title": "صناعة المحتوى بالذكاء الاصطناعي",
    "icon": "video",
    "summary": "إنتاج صور تجارية وعروض منتجات وحملات إعلانية وفيديوهات توليدية متسقة مع هوية العلامة التجارية.",
    "bullets": [
      "مرئيات الحملات بالذكاء الاصطناعي",
      "مسارات Runway و Kling و Flux",
      "الإخراج والمونتاج"
    ],
    "ctaLabel": "خطّط لإنتاج المحتوى",
    "contactSubject": "استفسار حول صناعة المحتوى بالذكاء الاصطناعي",
    "accent": "primary",
    "status": "published"
  },
  {
    "id": "creative-technology",
    "title": "التقنية الإبداعية",
    "icon": "palette",
    "summary": "الجمع بين أنظمة التصميم والويب التفاعلي وأدوات التوليد البصري لتقديم سرد بصري وتجارب رقمية متميزة.",
    "bullets": [
      "التوجيه البصري والهوية",
      "منصات العلامات التفاعلية",
      "أنظمة التصميم التوليدي"
    ],
    "ctaLabel": "استكشف التقنية الإبداعية",
    "contactSubject": "استفسار حول التقنية الإبداعية",
    "accent": "accent",
    "status": "published"
  },
  {
    "id": "digital-business-innovation",
    "title": "الابتكار التجاري الرقمي",
    "icon": "workflow",
    "summary": "تحول رقمي بقيادة عملية يجمع تشغيل التجارة الإلكترونية وأنظمة التسويق والبنية التقنية والتحديث بالذكاء الاصطناعي.",
    "bullets": [
      "التجارة الإلكترونية والقنوات الرقمية",
      "تحديث العمليات التشغيلية",
      "تنفيذ متكامل"
    ],
    "ctaLabel": "ابدأ التحول الرقمي",
    "contactSubject": "استفسار حول الابتكار التجاري الرقمي",
    "accent": "primary",
    "status": "published"
  },
  {
    "id": "digital-marketing-management",
    "title": "التسويق الرقمي وإدارة الصفحات",
    "icon": "palette",
    "summary": "إدارة صفحات العلامة من المحتوى إلى الحملة الممولة، بخطة تُبنى على المنتج والجمهور.",
    "bullets": ["محتوى منتجات قابل للنشر", "حملات ممولة على فيسبوك وإنستغرام", "إدارة الصفحات على فيسبوك وإنستغرام وتيك توك"],
    "ctaLabel": "اطلب خطة تسويق",
    "contactSubject": "استفسار حول التسويق الرقمي وإدارة الصفحات",
    "accent": "accent",
    "status": "published"
  },
  {
    "id": "ecommerce-operations",
    "title": "المتاجر الإلكترونية والتجارة الرقمية",
    "icon": "workflow",
    "summary": "تشغيل المتجر على قناة بيع جاهزة أو متجر مستقل، من عرض المنتج إلى وصول الطلب.",
    "bullets": ["إعداد الكتالوج وعرض المنتجات", "قناة بيع على أمازون مصر", "ربط المتجر بالصفحات والحملات"],
    "ctaLabel": "شغّل متجرك",
    "contactSubject": "استفسار حول المتاجر الإلكترونية والتجارة الرقمية",
    "accent": "primary",
    "status": "published"
  },
  {
    "id": "it-infrastructure",
    "title": "البنية التقنية والشبكات",
    "icon": "compass",
    "summary": "تأسيس وصيانة البنية التقنية للمكتب أو المتجر: خوادم وشبكات وأجهزة تعمل بلا انقطاع.",
    "bullets": ["إدارة خوادم لينكس وويندوز", "إدارة الشبكات والأنظمة", "Docker والنشر والتشغيل"],
    "ctaLabel": "راجع بنيتك التقنية",
    "contactSubject": "استفسار حول البنية التقنية والشبكات",
    "accent": "accent",
    "status": "published"
  },
  {
    "id": "web-development",
    "title": "بناء المواقع وتطوير الويب",
    "icon": "message-square-code",
    "summary": "مواقع عربية وإنجليزية سريعة على كود يمكن صيانته، مع النشر والمتابعة.",
    "bullets": ["React وTypeScript", "دعم كامل للعربية والكتابة من اليمين إلى اليسار", "نشر الموقع ومتابعته بعد التسليم"],
    "ctaLabel": "ابنِ موقعك",
    "contactSubject": "استفسار حول بناء المواقع وتطوير الويب",
    "accent": "primary",
    "status": "published"
  }
];

export const arCreativeGallery: CreativeGalleryItem[] = [
  {
    "slug": "rentalmarks",
    "title": "RentalMarks",
    "category": "generative-design",
    "summary": "هوية بصرية وحملة إطلاق (بانتظار الأعمال الأصلية ورابط مشروع Behance).",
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
    "summary": "نظام هوية مالية (بانتظار الأعمال الأصلية ورابط مشروع Behance).",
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
    "summary": "إبداعات إعلانية مدعومة بالذكاء الاصطناعي (بانتظار الأعمال الأصلية والرابط المباشر).",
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
    "summary": "هوية مستوحاة من التراث (بانتظار الأعمال الأصلية والرابط المباشر).",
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
    "summary": "مرئيات لعلامة عناية ورفاهية (بانتظار الأعمال الأصلية والرابط المباشر).",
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
    "summary": "حملة تحريرية بصرية (بانتظار الأعمال الأصلية والرابط المباشر).",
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
    "summary": "إطلاق علامة أسلوب حياة (بانتظار الأعمال الأصلية والرابط المباشر).",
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
    "summary": "حملة تصور منتجات تجميل (بانتظار الأعمال الأصلية والرابط المباشر).",
    "tools": [
      "Flux",
      "Kling"
    ],
    "status": "draft"
  }
];

export const arVideos: VideoRecord[] = [
  {
    "id": "9jLoij3DZXQ",
    "title": "الذكاء الاصطناعي للمبدعين — AI for Creative Professionals",
    "type": "بودكاست",
    "url": "https://www.youtube.com/watch?v=9jLoij3DZXQ",
    "status": "published"
  },
  {
    "id": "LKXknw-pTTM",
    "title": "منهجية تطوير العلامة التجارية — Brand Development Process",
    "type": "YouTube",
    "url": "https://www.youtube.com/watch?v=LKXknw-pTTM",
    "status": "published"
  },
  {
    "id": "fZUSpuskDxM",
    "title": "حملة إطلاق تقنية — Tech Launch Campaign",
    "type": "تسويق",
    "url": "https://www.youtube.com/watch?v=fZUSpuskDxM",
    "status": "published"
  },
  {
    "id": "C_jE0FHW6ZQ",
    "title": "مستقبل الذكاء الاصطناعي في التسويق — Future of AI in Marketing",
    "type": "بودكاست",
    "url": "https://www.youtube.com/watch?v=C_jE0FHW6ZQ",
    "status": "published"
  },
  {
    "id": "Huug1df6Xq8",
    "title": "مقطع قصير — مسار التصميم (AI Short)",
    "type": "Short",
    "url": "https://www.youtube.com/shorts/Huug1df6Xq8",
    "status": "published"
  },
  {
    "id": "YDLYVIZwk4M",
    "title": "مقطع قصير — الكشف عن الهوية (AI Short)",
    "type": "Short",
    "url": "https://www.youtube.com/shorts/YDLYVIZwk4M",
    "status": "published"
  }
];

export const arTestimonials: TestimonialRecord[] = [];

export const arSocials: SocialProfile[] = [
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
    "name": "البريد الإلكتروني",
    "url": "mailto:mahmoudali002@gmail.com",
    "icon": "mail"
  }
];

export const arNavigation: NavigationItem[] = [
  {
    "key": "home",
    "label": "الرئيسية",
    "path": "/"
  },
  {
    "key": "projects",
    "label": "المشاريع",
    "path": "/projects"
  },
  {
    "key": "creative",
    "label": "المختبر الإبداعي",
    "path": "/creative"
  },
  {
    "key": "about",
    "label": "نبذة عني",
    "path": "/about"
  },
  {
    "key": "contact",
    "label": "تواصل",
    "path": "/contact"
  }
];

export const arWorkflows: WorkflowContent = {
  "aiWorkflow": [
    "الفكرة",
    "البحث والتحليل",
    "هندسة الأوامر",
    "التوليد والبناء",
    "الأتمتة",
    "النشر والتشغيل",
    "التحسين المستمر",
    "النتائج العملية"
  ],
  "creativePipeline": [
    "البحث",
    "المفهوم الإبداعي",
    "تصميم الأوامر",
    "توليد الصور",
    "تحريك الفيديو",
    "المونتاج",
    "التسليم النهائي"
  ]
};

export const arSeo: Record<RouteKey, SeoMeta> = {
  "home": {
    "title": "محمود علي — المؤسس والرئيس التنفيذي لـ Mobile Magic | خبير استراتيجيات الذكاء الاصطناعي وتقني إبداعي",
    "description": "المنصة الشخصية ثنائية اللغة لمحمود علي: المؤسس والرئيس التنفيذي لـ Mobile Magic، وخبير استراتيجيات الذكاء الاصطناعي، وتقني إبداعي، وقائد الابتكار الرقمي في القاهرة، مصر.",
    "ogType": "website"
  },
  "projects": {
    "title": "المشاريع — محمود علي",
    "description": "أنظمة ذكاء اصطناعي وأتمتة وأعمال رقمية يبنيها ويديرها محمود علي.",
    "ogType": "website"
  },
  "projectDetail": {
    "title": "دراسة حالة — محمود علي",
    "description": "البنية التقنية ومسار التنفيذ والنتائج الموثّقة لمشروع مختار لمحمود علي.",
    "ogType": "article"
  },
  "creative": {
    "title": "المختبر الإبداعي وإنتاج الذكاء الاصطناعي — محمود علي",
    "description": "التوجيه البصري بالذكاء الاصطناعي، والإعلانات التوليدية، وأنظمة التصميم، وإنتاج الفيديو وتجارب التقنية الإبداعية لمحمود علي.",
    "ogType": "website"
  },
  "about": {
    "title": "نبذة عن محمود علي — المؤسس والرئيس التنفيذي لـ Mobile Magic | خبير استراتيجيات الذكاء الاصطناعي",
    "description": "خلفية متعددة التخصصات تجمع إدارة الأعمال وريادة الأعمال والبنية التحتية لتقنية المعلومات وبرمجة Python والذكاء الاصطناعي التوليدي والتقنية الإبداعية.",
    "ogType": "profile"
  },
  "contact": {
    "title": "تواصل مع محمود علي — استراتيجية الذكاء الاصطناعي والأتمتة والتقنية الإبداعية",
    "description": "ابدأ محادثة مع محمود علي حول استراتيجية الذكاء الاصطناعي، أو حلول الذكاء الاصطناعي التوليدي، أو وكلاء الأتمتة، أو التقنية الإبداعية، أو الابتكار التجاري الرقمي.",
    "ogType": "website"
  },
  "notFound": {
    "title": "404 — الصفحة غير موجودة | محمود علي",
    "description": "تعذر العثور على الصفحة المطلوبة في الموقع.",
    "ogType": "website"
  }
};
