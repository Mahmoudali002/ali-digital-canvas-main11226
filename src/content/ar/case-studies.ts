import type { CaseStudyRecord } from "../types";

export const arCaseStudies: CaseStudyRecord[] = [
  {
    "slug": "mobile-magic",
    "title": "Mobile Magic",
    "shortSummary": "نموذج دراسة حالة متكامل لتوثيق النشاط التجاري لـ Mobile Magic والهوية البصرية والموقع الإلكتروني والتجارة الإلكترونية والتسويق الرقمي وإنتاج المحتوى بالذكاء الاصطناعي والأتمتة — محفوظ في حالة المسودة لحين اعتماد الأدلة.",
    "category": "ai-applications",
    "status": "draft",
    "role": "المؤسس والرئيس التنفيذي",
    "client": "Mobile Magic",
    "objectives": [
      "توثيق السياق التجاري وهوية العلامة التجارية وبنية المتجر الإلكتروني بشكل فعلي.",
      "توثيق مسارات إنتاج المحتوى بالذكاء الاصطناعي وأتمتة العمليات المنفّذة فعلياً.",
      "نشر النتائج الموثّقة والمعتمدة فقط دون أي تقديرات غير مثبتة."
    ],
    "businessProblem": "مسودة — بانتظار التوثيق المعتمد للتحديات التجارية والتشغيلية والتسويقية الأولية في Mobile Magic.",
    "proposedSolution": "مسودة — بانتظار التوثيق المعتمد للتنفيذ المتكامل عبر العلامة التجارية والموقع والتسويق ومحتوى الذكاء الاصطناعي والأتمتة.",
    "technicalArchitecture": "مسودة — بانتظار توثيق بنية المتجر الإلكتروني وأدوات الربط ومسارات الأتمتة الفعلية.",
    "toolsAndTechnologies": [
      "E-Commerce Architecture",
      "Digital Marketing Systems",
      "AI Content Workflows",
      "Process Automation"
    ],
    "implementationWorkflow": [
      "تحليل النشاط التجاري والهوية البصرية",
      "تطوير الموقع الإلكتروني ومنصة التجارة الإلكترونية",
      "توحيد التسويق الرقمي وعرض المنتجات",
      "تفعيل إنتاج المحتوى بالذكاء الاصطناعي والأتمتة",
      "مراجعة واعتماد النتائج الموثّقة"
    ],
    "screenshots": [],
    "results": [],
    "ecommerceDetails": {
      "businessOverview": "مسودة — يُستكمل بالنظرة العامة المعتمدة حول نموذج عمل Mobile Magic والسوق المستهدف ونطاق التشغيل.",
      "brandIdentity": "مسودة — يُستكمل بمعايير الهوية البصرية ونبرة العلامة التجارية وأصولها المعتمدة.",
      "websiteAndEcommerce": "مسودة — يُستكمل بتفاصيل تطوير الموقع الإلكتروني وتجربة المتجر وتنظيم الكتالوج.",
      "digitalMarketing": "مسودة — يُستكمل بقنوات التسويق الرقمي وتخطيط الحملات ومنهجية الوصول للجمهور.",
      "aiContentProduction": "مسودة — يُستكمل بتوثيق مسارات إنتاج المحتوى والمرئيات بالذكاء الاصطناعي للمنتجات والحملات.",
      "automation": "مسودة — يُستكمل بمسارات الأتمتة المنفّذة فعلياً في التسويق أو التشغيل أو إدارة المحتوى.",
      "technicalImplementation": "مسودة — يُستكمل بتفاصيل التنفيذ التقني والأدوات والتكاملات الفعلية.",
      "verifiedOutcomes": []
    }
  }
  ,
  {
    "slug": "mobile-magic-ecommerce",
    "title": "متجر موبايل ماجيك الإلكتروني",
    "shortSummary": "متجر إلكتروني كامل لمخزون موبايل ماجيك: كتالوج بأقسام وفلترة بموديل الموبايل، وسلة، وإتمام طلب بالدفع عند الاستلام.",
    "category": "web-development",
    "status": "published",
    "role": "بناء وتطوير",
    "client": "Mobile Magic",
    "objectives": [
      "بناء متجر إلكتروني كامل بواجهة عربية.",
      "كتالوج يصل بالعميل إلى المنتج المناسب لموديل موبايله.",
      "مسار شراء يناسب السوق المصري بالدفع عند الاستلام."
    ],
    "businessProblem": "المخزون موجود في المعرض وعلى قنوات بيع جاهزة، والناقص متجر خاص يعرض الكتالوج كاملًا ويستقبل الطلب مباشرة.",
    "proposedSolution": "متجر بواجهة React: صفحة رئيسية، وكتالوج مقسّم إلى أقسام، وبحث وفلترة بالقسم والماركة والسعر، واختيار موديل الموبايل، وقائمة مفضلة وسلة، وصفحة مستقلة لكل منتج، وإتمام طلب بمحافظات مصر مع الدفع عند الاستلام.",
    "technicalArchitecture": "واجهة React، وطبقة بيانات Supabase، واستضافة على Cloudflare Pages.",
    "toolsAndTechnologies": ["React", "TypeScript", "Supabase", "Cloudflare Pages"],
    "implementationWorkflow": [
      "بناء الواجهة والصفحة الرئيسية",
      "الكتالوج والأقسام وفلترة الموديلات",
      "صفحة المنتج والمواصفات والتقييمات",
      "السلة وإتمام الطلب",
      "الدفع عند الاستلام وصفحة التأكيد عبر واتساب"
    ],
    "results": [
      "المسار متصل من التصفح إلى صفحة إتمام الطلب.",
      "المتجر نسخة تجريبية، ولم يُنشر رسميًا بعد."
    ],
    "links": {
      "liveDemo": "https://mobile-magic-store.pages.dev/"
    },
    "liveDemoLabel": "شوف المتجر",
    "relatedSlugs": ["portfolio-platform", "mobile-magic-store"]
  },
  {
    "slug": "mobile-magic-store",
    "title": "موبايل ماجيك",
    "shortSummary": "متجر اكسسوارات موبايل بدأ من الصفر: الاسم والهوية، وصفحات على فيسبوك وإنستغرام وتيك توك، والمحتوى، والحملات الممولة، والحضور على أمازون مصر وخرائط جوجل.",
    "category": "digital-marketing",
    "status": "published",
    "role": "المؤسس والرئيس التنفيذي",
    "client": "Mobile Magic",
    "objectives": [
      "بناء حضور تجاري كامل من الصفر.",
      "تشغيل المتجر ومبيعاته بجانب التسويق.",
      "ربط القنوات الرقمية بالطلبات اليومية."
    ],
    "businessProblem": "بداية من الصفر: لا صفحات ولا محتوى ولا حملات، ومتجر يحتاج حضورًا رقميًا يصل إلى عميل يبحث عن اكسسوارات أصلية.",
    "proposedSolution": "بناء العلامة والصفحات على فيسبوك وإنستغرام وتيك توك، وإنتاج المحتوى، وإدارة الحملات الممولة، وتشغيل قنوات بيع على أمازون مصر وخرائط جوجل.",
    "toolsAndTechnologies": ["Facebook", "Instagram", "TikTok", "Amazon Egypt", "Google Maps"],
    "implementationWorkflow": [
      "بناء الهوية والصفحات",
      "إنتاج محتوى المنتجات",
      "إدارة الحملات الممولة",
      "تشغيل قنوات البيع",
      "متابعة الطلبات"
    ],
    "results": [],
    "relatedSlugs": ["mobile-magic-ecommerce", "haircare-page", "elqady-mattresses"]
  },
  {
    "slug": "haircare-page",
    "title": "صفحة العناية بالشعر",
    "shortSummary": "صفحة عناية بالشعر كانت شبه متوقفة، أُعيد تشغيلها بالمحتوى والحملات الممولة.",
    "category": "digital-marketing",
    "status": "published",
    "role": "تسويق ومحتوى",
    "objectives": [
      "إعادة تشغيل صفحة شبه متوقفة.",
      "بناء محتوى منتجات منتظم.",
      "إدارة الحملات الممولة على المنتجات."
    ],
    "businessProblem": "صفحة شبه متوقفة، بلا محتوى منتظم ولا حملات، ومبيعاتها واقفة معها.",
    "proposedSolution": "إدارة المحتوى والحملات الممولة على منتجات الصفحة لمدة تقارب السنتين.",
    "toolsAndTechnologies": ["Facebook", "Meta Ads"],
    "implementationWorkflow": ["تحليل حالة الصفحة", "خطة محتوى منتجات", "حملات ممولة", "متابعة الأداء"],
    "results": [],
    "relatedSlugs": ["elqady-mattresses", "mobile-magic-store"]
  },
  {
    "slug": "elqady-mattresses",
    "title": "القاضي للمراتب",
    "shortSummary": "براند مراتب له معرض في حدائق حلوان، كان في ركود تام: أسبوع إلى عشرة أيام من غير طلب.",
    "category": "digital-marketing",
    "status": "published",
    "role": "تسويق رقمي",
    "objectives": [
      "إعادة الطلب إلى معرض توقف عنه.",
      "بناء حضور رقمي للبراند بجانب المعرض."
    ],
    "businessProblem": "أسبوع إلى عشرة أيام تمر من غير طلب واحد.",
    "proposedSolution": "تسويق رقمي للبراند: محتوى يعرض المنتج، وحملات ممولة تصل إلى جمهور المنطقة.",
    "toolsAndTechnologies": ["Facebook", "Meta Ads"],
    "implementationWorkflow": ["تحديد حالة السوق والجمهور", "محتوى منتجات", "حملات ممولة", "متابعة الطلبات"],
    "results": [],
    "relatedSlugs": ["haircare-page", "mobile-magic-store"]
  },
  {
    "slug": "portfolio-platform",
    "title": "منصة البورتفوليو دي",
    "shortSummary": "موقع عربي وإنجليزي مبني بـReact وTypeScript، بدعم RTL كامل واختبارات آلية.",
    "category": "web-development",
    "status": "published",
    "role": "تطوير",
    "objectives": [
      "منصة ثنائية اللغة تعرض الأعمال بالعربية والإنجليزية.",
      "كل صفحة تُفتح مباشرة من رابطها.",
      "اختبارات تحمي ما بُني عند كل تغيير."
    ],
    "businessProblem": "صفحة تعريف ثابتة لا تكفي لعرض الأعمال بالعربية والإنجليزية ولا للنشر المستمر.",
    "proposedSolution": "منصة بواجهة React وTypeScript، بدعم كامل للكتابة من اليمين إلى اليسار، واختبارات آلية، ونشر على GitHub Pages.",
    "toolsAndTechnologies": ["React", "TypeScript", "Vite", "GitHub Pages"],
    "implementationWorkflow": ["بناء الواجهة ثنائية اللغة", "دعم RTL", "اختبارات آلية", "النشر على GitHub Pages"],
    "results": ["منشور على GitHub Pages، وكل صفحة تُفتح مباشرة."],
    "relatedSlugs": ["mobile-magic-ecommerce"]
  }
];
