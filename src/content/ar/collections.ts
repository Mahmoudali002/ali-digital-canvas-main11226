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
    "title": "Oracle Cloud Infrastructure 2024 Generative AI Certified Professional",
    "organization": "Oracle",
    "year": "2024",
    "status": "published"
  },
  {
    "id": "prompt-engineering-training",
    "title": "مدرّب في كورس تدريبي على هندسة البرومبت بالذكاء الاصطناعي",
    "status": "published"
  }
];

export const arServiceOffers: ServiceOfferRecord[] = [
  {
    "id": "ai-diagnostic",
    "title": "تشخيص الذكاء الاصطناعي وخريطة طريق",
    "summary": "فحص عملي لطريقة عمل شركتك يحدد أين يوفر الذكاء الاصطناعي وقتًا أو تكلفة فعلية، ويخرج بخريطة طريق تنفيذية بدل تجربة أدوات عشوائية.",
    "audience": "لشركة تريد أن تعرف من أين تبدأ قبل أن تصرف على أدوات.",
    "priceFrom": "12,000 ج.م",
    "duration": "من أسبوعين إلى ثلاثة أسابيع",
    "steps": [
      "جلسة تشخيص معك ومع فريق التشغيل، ومراجعة العمليات والأدوات الحالية.",
      "تحديد من ثلاثة إلى خمسة حالات استخدام بالأرقام: الوقت والتكلفة التي توفرها كل حالة.",
      "تسليم خريطة طريق مكتوبة: أول أتمتة، والأدوات المطلوبة، والتكلفة الشهرية المتوقعة، ومقياس نجاح لكل خطوة."
    ],
    "icon": "compass",
    "status": "published"
  },
  {
    "id": "automation-build",
    "title": "بناء أتمتة وأدوات",
    "summary": "بناء أول نظام يعمل فعليًا: ردود الاستفسارات، أو متابعة العملاء، أو الفواتير، ويجري على بياناتك الحقيقية.",
    "audience": "لشركة عندها عملية واضحة تستهلك وقتًا كل يوم.",
    "priceFrom": "25,000 ج.م",
    "duration": "من ثلاثة إلى ستة أسابيع",
    "steps": [
      "اختيار أول عملية: ردود الاستفسارات، أو متابعة العملاء، أو الفواتير.",
      "بناء سير العمل وتجربته على بياناتك الحقيقية لمدة أسبوع.",
      "التسليم مع توثيق، وتدريب ساعتين لفريقك، ومتابعة لمدة شهر."
    ],
    "note": "تكلفة الأدوات والاستضافة منفصلة، وعادة بين 30 و60 دولارًا شهريًا.",
    "icon": "workflow",
    "status": "published"
  },
  {
    "id": "team-training",
    "title": "تدريب الفريق",
    "summary": "ورشة عملية يبني فيها كل مشارك سير عمل على مهمة من عمله الحقيقي، فيخرج الفريق بشيء يعمل من الأسبوع التالي.",
    "audience": "لفريق يحتاج إلى استخدام الذكاء الاصطناعي في شغله اليومي بأمان.",
    "priceFrom": "18,000 ج.م",
    "duration": "يوم واحد أو ثلاث جلسات",
    "steps": [
      "تحديد القسم والعمليات التي سيعمل عليها الفريق.",
      "ورشة عملية يبني فيها كل مشارك سير عمل على مهمة من عمله الحقيقي.",
      "دليل استخدام داخلي، وجلسة متابعة بعد أسبوعين."
    ],
    "note": "الورشة حتى 20 مشاركًا، واليوم الكامل 30,000 ج.م.",
    "icon": "bot",
    "status": "published"
  }
];

export const arFaqItems: FaqItemRecord[] = [
  {
    "id": "cost-and-time",
    "question": "التكلفة والوقت؟",
    "answer": "التشخيص يبدأ من 12,000 ج.م ويأخذ من أسبوعين إلى ثلاثة أسابيع. بناء الأتمتة يبدأ من 25,000 ج.م ويأخذ من ثلاثة إلى ستة أسابيع. تدريب الفريق يبدأ من 18,000 ج.م ومدة يوم واحد. الأسعار لا تشمل الضريبة، والدفع 50% مقدم.",
    "status": "published"
  },
  {
    "id": "technical-team",
    "question": "هل أحتاج فريقًا تقنيًا أو بنية موجودة؟",
    "answer": "لا. العمل يبدأ من العمليات التي لديك، لا من التقنية. إن كان لديك فريق تقني نعمل معه، وإن لم يكن فأجهّز كل شيء وأسلّمه موثقًا وجاهزًا للتشغيل.",
    "status": "published"
  },
  {
    "id": "existing-tools",
    "question": "هل تعمل على أدواتي الحالية أم ستغيّرها؟",
    "answer": "أبدأ بما لديك: إكسل، وواتساب، وجداول جوجل، وأي نظام لإدارة العملاء. لا أستبدل أداة إلا إذا كانت هي المشكلة نفسها، وأشرح السبب قبل التغيير.",
    "status": "published"
  },
  {
    "id": "what-i-need",
    "question": "ما الذي تحتاجه مني لنبدأ؟",
    "answer": "جلسة واحدة معك، ووصف العملية التي تستهلك وقتك، ووصول إلى بيانات حقيقية أو نموذج منها. لا شيء تقني مطلوب منك.",
    "status": "published"
  },
  {
    "id": "after-delivery",
    "question": "ماذا يحدث بعد التسليم لو لم تعمل الأداة؟",
    "answer": "كل تسليم فيه مقياس نجاح متفق عليه من البداية. وخلال شهر المتابعة الموجود في العرض، الإصلاح عليّ. وإن لم يتحقق المقياس نعود إلى الخطوة السابقة ونصلحها.",
    "status": "published"
  },
  {
    "id": "vs-large-company",
    "question": "ما الفرق بينك وبين شركة كبيرة؟",
    "answer": "الشركة الكبيرة تسلّمك فريقًا ومشروعًا كبيرًا. أنا أعمل بنفسي على أول أداة، فتبدأ صغيرة وتكبر بالأرقام، وكل ما يُسلَّم موثق ليمكنك المتابعة دوني.",
    "status": "published"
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
      "slug": "generative-pattern",
      "title": "نظام باترن هندسي متولّد",
      "category": "generative-design",
      "summary": "باترن مبني على قاعدة مش مرسوم بالإيد: تلات شبكات فوق بعض بمقاسات مختلفة، وفي كل خانة قوسان بيتوصلوا ببعض في خطوط سايبة عبر الخانات. بذرة ثابتة بتحدّد اتجاه الأقواس ونقطة الضوء، والتناظر مرايا بين النصين، والذهبي بيتجمّع حوالين نقطة واحدة.",
      "tools": [
        "Generative code",
        "SVG",
        "Node.js"
      ],
      "coverImage": {
        "src": "/images/creative/generative-pattern.webp",
        "alt": "باترن هندسي متولّد بأقواس متداخلة وذهبي على كحلي",
        "width": 1600,
        "height": 1600
      },
      "status": "published"
    },
  {
    "slug": "generative-logo-system",
    "title": "نظام لوجو توليدي — حالات من قاعدة واحدة",
    "category": "generative-design",
    "summary": "العلامة مش مرسومة، متولّدة من قاعدة واحدة: مضلّع منتظم بتوصل رؤوسه بخطوة ثابتة فيطلع شكل نجمي، وحلقة ذهبية بنسبة ثابتة جوه كل حالة، ونقطة ذهبية على كل رأس. المعامل الوحيد اللي بيتحرّك هو عدد الأضلاع والخطوة، ومنهم بتيجي الحالات المختلفة على نفس الشيت، وكل واحدة بتفضل من نفس العيلة.",
    "tools": [
      "Generative code",
      "SVG",
      "Node.js"
    ],
    "coverImage": {
      "src": "/images/creative/generative-logo-system.webp",
      "alt": "شيت لوجو توليدي بأشكال نجمية زرقاء ونقاط ذهبية على كحلي",
      "width": 1600,
      "height": 1600
    },
    "status": "published"
  },
  {
    "slug": "generative-data-poster",
    "title": "بوستر توليدي من بيانات",
    "category": "generative-design",
    "summary": "الأبعاد والألوان والحركة كلها بتتحسب من ملف بيانات، مش مرسومة بالإيد: كل قيمة بتحوّل قوس في حلقة، وسُمك القوس ولونه من نفس القيمة، ونصف قطر الفتحة الوسطى من مجموع السلسلة، وطول الأعمدة تحت من سلسلة تانية. البوستر مافيهوش أرقام ولا أسماء، الشكل هو البيان.",
    "tools": [
      "Generative code",
      "Data visualisation",
      "SVG"
    ],
    "coverImage": {
      "src": "/images/creative/generative-data-poster.webp",
      "alt": "بوستر توليدي بحلقات بيانية زرقاء وذهبية وأعمدة على كحلي",
      "width": 1600,
      "height": 1600
    },
    "status": "published"
  },
{
    "slug": "cinematic-ai-motion",
    "title": "مشاهد سينمائية بالذكاء الاصطناعي — أنيميشن توليدي",
    "category": "ai-video",
    "summary": "مشاهد متحركة مولّدة بالذكاء الاصطناعي لسرد قصص المنتجات والعلامات، بأدوات Flux وMidjourney وRunway وKling.",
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
      "alt": "غلاف مشروع مشاهد سينمائية بالذكاء الاصطناعي — أنيميشن توليدي على Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/223687537/Cinematic-AI-Motion-Scenes-Generative-Animation",
    "status": "published"
  },
  {
    "slug": "ai-product-ads",
    "title": "إعلانات منتجات بالذكاء الاصطناعي (صور حقيقية + AI)",
    "category": "ai-advertising",
    "summary": "إعلانات فيديو للمنتجات تجمع التصوير الحقيقي مع التحسين والتحريك والمونتاج بالذكاء الاصطناعي.",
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
      "alt": "غلاف مشروع إعلانات منتجات بالذكاء الاصطناعي (صور حقيقية + AI) على Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/223685261/AI-Generated-Product-Ads-(Real-AI-Hybrid)",
    "status": "published"
  },
  {
    "slug": "logo-animation",
    "title": "شعارات متحركة بالذكاء الاصطناعي",
    "category": "ai-video",
    "summary": "مقدمات متحركة لشعارات علامات، مصممة بالذكاء الاصطناعي التوليدي وحرّكها Runway وKling وHelio AI.",
    "tools": [
      "Runway ML",
      "Kling",
      "Helio AI"
    ],
    "coverImage": {
      "src": "/images/creative/logo-animation.webp",
      "alt": "غلاف مشروع شعارات متحركة بالذكاء الاصطناعي على Behance",
      "width": 1200,
      "height": 750
    },
    "behanceUrl": "https://www.behance.net/gallery/223675647/AI-Powered-Logo-Animation-Showcase",
    "status": "published"
  },
  {
    "slug": "mattress-poster-series",
    "title": "سلسلة بوسترات تخفيضات المراتب",
    "category": "ai-advertising",
    "summary": "سلسلة بوسترات عمودية بعنوان «MATTRESS SALE»: كل بوستر بسرير في غرفة مؤثثة، وعنوان كبير تحته شريط نص. نفس التخطيط متكرر بثلاث لوحات ألوان: رمادي هادي، وردي باستيل، وأزرق مخضر.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/mattress-poster-series.webp",
      "alt": "غلاف مشروع سلسلة بوسترات تخفيضات المراتب على Behance",
      "width": 1200,
      "height": 675
    },
    "behanceUrl": "https://www.behance.net/gallery/222580987/Dreamy-Comfort-Mattress-Sale-Poster-Series",
    "status": "published"
  },
  {
    "slug": "hyperrealistic-mattress-ad",
    "title": "إعلان مراتب بواقعية فائقة",
    "category": "ai-advertising",
    "summary": "مشاهد خارجية شبه فوتوغرافية لسرير مراتب في الطبيعة: جانب بحيرة صغيرة في حديقة جبلية بألوان الخريف، وتراس مطل على الجبال، وسرير دائري على حافة مسبح. إضاءة طبيعية وتفاصيل عالية، من غير نصوص أو شعارات.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/hyperrealistic-mattress-ad.webp",
      "alt": "غلاف مشروع إعلان مراتب بواقعية فائقة على Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/222578795/Hyperrealistic-Mattress-Advertisement-Design",
    "status": "published"
  },
  {
    "slug": "golden-biotin-packaging",
    "title": "تغليف Golden Biotin للعناية بالشعر والبشرة",
    "category": "ai-images",
    "summary": "تغليف أزرق داكن بلمسات ذهبية لخط عناية بالشعر: زجاجتان بمضخة وبرطمان، وعلامة Golden Biotin مطبوعة على العبوة. الخلفية ليلية فيها هلال وفوانيس مضيئة، والعبوات على سطح لامع.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/golden-biotin-packaging.webp",
      "alt": "غلاف مشروع تغليف Golden Biotin للعناية بالشعر والبشرة على Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/222577119/Golden-Biotin-Elegant-Packaging-for-Hair-Skin-Wellness",
    "status": "published"
  },
  {
    "slug": "panda-beauty",
    "title": "PANDA Beauty — تصميم مستوحى من الطبيعة",
    "category": "ai-images",
    "summary": "أربع عبوات صفراء بعلامة Panda Hair Care على طاولة خشبية، حواليها أوراق استوائية وفوانيس معلقة وزهور بيضاء. الخلفية خضراء ضبابية والإضاءة دافئة، وتفاصيل العبوات واضحة.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/panda-beauty.webp",
      "alt": "غلاف مشروع PANDA Beauty — تصميم مستوحى من الطبيعة على Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/222577081/PANDA-Beauty-Harmonizing-Nature-and-Elegant-Design",
    "status": "published"
  },
  {
    "slug": "cosmic-canopy-banner",
    "title": "بانر ويب Cosmos Canopy",
    "category": "creative-compositions",
    "summary": "بانرات أفقية للويب فيها رائد فضاء ببدلة بيضاء وواقي وجه متوهج، واقف في غابة استوائية بين صخور وأزهار وردية. في بعض اللقطات طير جارح بني واقف على يده أو على فرع، والإضاءة بين الظل والشمس.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/cosmic-canopy-banner.webp",
      "alt": "غلاف مشروع بانر ويب Cosmos Canopy على Behance",
      "width": 1200,
      "height": 670
    },
    "behanceUrl": "https://www.behance.net/gallery/222578271/Cosmic-Canopy-Futuristic-Exploration-Web-Banner",
    "status": "published"
  },
  {
    "slug": "ai-art",
    "title": "فن بالذكاء الاصطناعي",
    "category": "ai-images",
    "summary": "غروب شمس من نافذة على شكل قوس: مآذن وقبة جامع في الخلفية، وأمامها أرضية خشبية عليها فانوس مضيء وطبق تمر. ألوان دافئة وسماء برتقالية.",
    "tools": [],
    "coverImage": {
      "src": "/images/creative/ai-art.webp",
      "alt": "غلاف مشروع فن بالذكاء الاصطناعي على Behance",
      "width": 1024,
      "height": 1024
    },
    "behanceUrl": "https://www.behance.net/gallery/222058865/AI-ART",
    "status": "published"
  },
];

export const arVideos: VideoRecord[] = [
  {
    "id": "AizSmaWC2Qk",
    "title": "من غير فريق تصوير: عملت إعلان كامل بالـAI",
    "type": "إعلان بالـAI",
    "url": "https://www.youtube.com/watch?v=AizSmaWC2Qk",
    "status": "published"
  },
  {
    "id": "9jLoij3DZXQ",
    "title": "لوجو أنيميشن بالـAI — Forex Shark Brand Intro",
    "type": "لوجو أنيميشن",
    "url": "https://www.youtube.com/watch?v=9jLoij3DZXQ",
    "status": "published"
  },
  {
    "id": "LKXknw-pTTM",
    "title": "سيروم Ellavem لنمو الشعر",
    "type": "إعلان منتج بالـAI",
    "url": "https://www.youtube.com/watch?v=LKXknw-pTTM",
    "status": "published"
  },
  {
    "id": "fZUSpuskDxM",
    "title": "إعلان Relax Mattress بالـAI",
    "type": "إعلان منتج بالـAI",
    "url": "https://www.youtube.com/watch?v=fZUSpuskDxM",
    "status": "published"
  },
  {
    "id": "C_jE0FHW6ZQ",
    "title": "لوجو أنيميشن لـAd-Master",
    "type": "لوجو أنيميشن",
    "url": "https://www.youtube.com/watch?v=C_jE0FHW6ZQ",
    "status": "published"
  },
  {
    "id": "Huug1df6Xq8",
    "title": "كشف هوية القاضي بلوجو ثلاثي الأبعاد بالـAI",
    "type": "لوجو أنيميشن",
    "url": "https://www.youtube.com/shorts/Huug1df6Xq8",
    "status": "published"
  },
  {
    "id": "YDLYVIZwk4M",
    "title": "إعلان منتجات شعر وعناية بالبشرة بالـAI",
    "type": "إعلان منتج بالـAI",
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
    "key": "services",
    "label": "الخدمات",
    "path": "/services"
  },
  {
    "key": "projects",
    "label": "المشاريع",
    "path": "/projects"
  },
  {
    "key": "articles",
    "label": "المقالات",
    "path": "/articles"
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
    "title": "محمود علي — استشارات ذكاء اصطناعي للشركات الصغيرة والمتوسطة",
    "description": "أساعد أصحاب الشركات الصغيرة والمتوسطة على تحويل الذكاء الاصطناعي إلى أدوات تعمل فعلًا: تشخيص وخريطة طريق، وبناء أتمتة وأدوات، وتدريب الفريق. القاهرة، مصر.",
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
  "articles": {
    "title": "مقالات عن الأتمتة والذكاء الاصطناعي — محمود علي",
    "description": "مقالات عملية لأصحاب الشركات الصغيرة والمتوسطة: أتمتة الأعمال بالذكاء الاصطناعي، وحساب التوفير، واختيار الأدوات، وتدريب الفريق.",
    "ogType": "website"
  },
  "articleDetail": {
    "title": "مقال — محمود علي",
    "description": "مقال عملي عن الأتمتة والذكاء الاصطناعي في الشركات الصغيرة والمتوسطة.",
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
  "services": {
    "title": "الخدمات — محمود علي",
    "description": "ثلاث خدمات للشركات الصغيرة والمتوسطة: تشخيص الذكاء الاصطناعي وخريطة طريق، وبناء أتمتة وأدوات، وتدريب الفريق، بأسعار تبدأ من وخطوات واضحة.",
    "ogType": "website"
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
