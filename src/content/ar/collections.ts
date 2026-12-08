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

export const arExperience: ExperienceRecord[] = [];

export const arSkills: SkillGroup[] = [
  { id: "ai-models", group: "الذكاء الاصطناعي والنماذج", items: ["Gemini", "GPT", "Claude", "LangChain", "Vision AI"], status: "published" },
  { id: "gen-media", group: "الوسائط التوليدية", items: ["Midjourney", "Runway", "Flux", "Kling", "ComfyUI", "CapCut"], status: "published" },
  { id: "frontend", group: "تطوير الواجهات الأمامية", items: ["React", "TypeScript", "Tailwind CSS", "Vite"], status: "published" },
  { id: "backend", group: "الأنظمة الخلفية وقواعد البيانات", items: ["Node.js", "Express", "Python", "PostgreSQL"], status: "published" },
  { id: "cloud", group: "السحابة والتشغيل", items: ["Firebase", "Supabase", "Docker", "GitHub"], status: "published" },
];

// تبقى الشهادات في حالة مسودة حتى إضافة روابط التحقق الرسمية.
export const arCertifications: CertificationRecord[] = [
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

export const arServices: ServiceRecord[] = [
  {
    id: "ai-applications",
    title: "تطبيقات الذكاء الاصطناعي",
    icon: "sparkles",
    summary: "تطوير تطبيقات ويب ومنتجات برمجية مدعومة بالذكاء الاصطناعي ببنية قابلة للصيانة.",
    bullets: ["React + TypeScript + Node", "تنسيق النماذج اللغوية", "مسارات بيانات منظّمة"],
    accent: "violet",
    span: "md:col-span-2",
    status: "published",
  },
  {
    id: "ai-agents",
    title: "وكلاء الذكاء الاصطناعي",
    icon: "bot",
    summary: "بناء وكلاء سير عمل باستخدام Gemini و GPT و Claude و LangChain.",
    bullets: ["استدلال متعدد الخطوات", "تكامل مع الأدوات", "ضوابط وتحقق"],
    accent: "cyan",
    status: "published",
  },
  {
    id: "ai-video",
    title: "إنتاج الفيديو بالذكاء الاصطناعي",
    icon: "video",
    summary: "إعلانات وعروض منتجات ومواد مرئية منتجة بأدوات الذكاء الاصطناعي التوليدي.",
    bullets: ["Runway • Kling • Flux", "بناء القصة البصرية", "المونتاج والإخراج"],
    accent: "violet",
    status: "published",
  },
  {
    id: "creative-ai",
    title: "التصميم الإبداعي بالذكاء الاصطناعي",
    icon: "palette",
    summary: "استكشاف الهويات البصرية وتصور المنتجات والأنظمة الإبداعية للحملات.",
    bullets: ["Midjourney • ComfyUI", "أنظمة الحملات", "التوجيه البصري"],
    accent: "cyan",
    span: "md:col-span-2",
    status: "published",
  },
  {
    id: "prompt-engineering",
    title: "هندسة الأوامر",
    icon: "message-square-code",
    summary: "تصميم أوامر منظّمة ومكتبات قابلة لإعادة الاستخدام وتقييم متسق للمخرجات.",
    bullets: ["مكتبات أوامر", "مخرجات مهيكلة", "توجيه النماذج"],
    accent: "violet",
    status: "published",
  },
  {
    id: "automation-systems",
    title: "أنظمة الأتمتة",
    icon: "workflow",
    summary: "أتمتة العمليات التجارية والتجارة الإلكترونية والتسويق وإنتاج المحتوى.",
    bullets: ["Zapier • Make • n8n", "ربط واجهات API", "رفع الكفاءة التشغيلية"],
    accent: "cyan",
    status: "published",
  },
];

export const arCreativeGallery: CreativeGalleryItem[] = [
  { slug: "rentalmarks", title: "RentalMarks", category: "الذكاء الاصطناعي الإبداعي", summary: "هوية بصرية وحملة إطلاق (بانتظار الأعمال الأصلية ورابط مشروع Behance).", tools: ["Midjourney", "Illustrator"], status: "draft" },
  { slug: "forex-shark", title: "Forex Shark", category: "الذكاء الاصطناعي الإبداعي", summary: "نظام هوية مالية (بانتظار الأعمال الأصلية ورابط مشروع Behance).", tools: ["Flux", "After Effects"], status: "draft" },
  { slug: "ad-master", title: "Ad-Master", category: "الذكاء الاصطناعي الإبداعي", summary: "إبداعات إعلانية مدعومة بالذكاء الاصطناعي (بانتظار الأعمال الأصلية والرابط المباشر).", tools: ["Midjourney", "CapCut"], status: "draft" },
  { slug: "al-rayan", title: "Al-Rayan", category: "الذكاء الاصطناعي الإبداعي", summary: "هوية مستوحاة من التراث (بانتظار الأعمال الأصلية والرابط المباشر).", tools: ["Midjourney", "Illustrator"], status: "draft" },
  { slug: "relax", title: "Relax", category: "الذكاء الاصطناعي الإبداعي", summary: "مرئيات لعلامة عناية ورفاهية (بانتظار الأعمال الأصلية والرابط المباشر).", tools: ["Flux", "Photoshop"], status: "draft" },
  { slug: "al-qadi", title: "Al-Qadi", category: "الذكاء الاصطناعي الإبداعي", summary: "حملة تحريرية بصرية (بانتظار الأعمال الأصلية والرابط المباشر).", tools: ["Midjourney", "InDesign"], status: "draft" },
  { slug: "hearty", title: "Hearty", category: "الذكاء الاصطناعي الإبداعي", summary: "إطلاق علامة أسلوب حياة (بانتظار الأعمال الأصلية والرابط المباشر).", tools: ["Midjourney", "Figma"], status: "draft" },
  { slug: "panda-beauty", title: "Panda Beauty", category: "الذكاء الاصطناعي الإبداعي", summary: "حملة تصور منتجات تجميل (بانتظار الأعمال الأصلية والرابط المباشر).", tools: ["Flux", "Kling"], status: "draft" },
];

export const arVideos: VideoRecord[] = [
  { id: "9jLoij3DZXQ", title: "الذكاء الاصطناعي للمبدعين — AI for Creative Professionals", type: "بودكاست", url: "https://www.youtube.com/watch?v=9jLoij3DZXQ", status: "published" },
  { id: "LKXknw-pTTM", title: "منهجية تطوير العلامة التجارية — Brand Development Process", type: "YouTube", url: "https://www.youtube.com/watch?v=LKXknw-pTTM", status: "published" },
  { id: "fZUSpuskDxM", title: "حملة إطلاق تقنية — Tech Launch Campaign", type: "تسويق", url: "https://www.youtube.com/watch?v=fZUSpuskDxM", status: "published" },
  { id: "C_jE0FHW6ZQ", title: "مستقبل الذكاء الاصطناعي في التسويق — Future of AI in Marketing", type: "بودكاست", url: "https://www.youtube.com/watch?v=C_jE0FHW6ZQ", status: "published" },
  { id: "Huug1df6Xq8", title: "مقطع قصير — مسار التصميم (AI Short)", type: "Short", url: "https://www.youtube.com/shorts/Huug1df6Xq8", status: "published" },
  { id: "YDLYVIZwk4M", title: "مقطع قصير — الكشف عن الهوية (AI Short)", type: "Short", url: "https://www.youtube.com/shorts/YDLYVIZwk4M", status: "published" },
];

export const arTestimonials: TestimonialRecord[] = [];

export const arSocials: SocialProfile[] = [
  { id: "github", name: "GitHub", url: "https://github.com/mahmoudali002", icon: "github" },
  { id: "linkedin", name: "LinkedIn", url: "https://linkedin.com/in/mahmoudali002", icon: "linkedin" },
  { id: "youtube", name: "YouTube", url: "https://www.youtube.com/@MahmoudAli-002", icon: "youtube" },
  { id: "behance", name: "Behance", url: "https://www.behance.net/mahmoudali002", icon: "behance" },
  { id: "instagram", name: "Instagram", url: "https://instagram.com/mahmoudali002", icon: "instagram" },
  { id: "email", name: "البريد الإلكتروني", url: "mailto:mahmoudali002@gmail.com", icon: "mail" },
];

export const arNavigation: NavigationItem[] = [
  { key: "home", label: "الرئيسية", path: "/" },
  { key: "projects", label: "المشاريع", path: "/projects" },
  { key: "creative", label: "الأعمال الإبداعية", path: "/creative" },
  { key: "about", label: "نبذة عني", path: "/about" },
  { key: "contact", label: "تواصل", path: "/contact" },
];

export const arWorkflows: WorkflowContent = {
  aiWorkflow: [
    "الفكرة",
    "البحث والتحليل",
    "هندسة الأوامر",
    "التوليد والبناء",
    "الأتمتة",
    "النشر والتشغيل",
    "التحسين المستمر",
    "النتائج العملية",
  ],
  creativePipeline: [
    "البحث",
    "المفهوم الإبداعي",
    "تصميم الأوامر",
    "توليد الصور",
    "تحريك الفيديو",
    "المونتاج",
    "التسليم النهائي",
  ],
};

export const arSeo: Record<RouteKey, SeoMeta> = {
  home: {
    title: "محمود علي — مهندس ذكاء اصطناعي توليدي وتقني إبداعي",
    description:
      "الموقع الشخصي ثنائي اللغة لمحمود علي: تطبيقات الذكاء الاصطناعي، الوكلاء الذكيون، أتمتة الأعمال، والإنتاج الإبداعي.",
    ogType: "website",
  },
  projects: {
    title: "المشاريع ودراسات الحالة — محمود علي",
    description:
      "تطبيقات ذكاء اصطناعي ووكلاء ذكيون ودراسات حالة هندسية موثّقة لمحمود علي.",
    ogType: "website",
  },
  projectDetail: {
    title: "دراسة حالة — محمود علي",
    description:
      "البنية التقنية وخطوات التنفيذ والنتائج الموثّقة لمشروع مختار لمحمود علي.",
    ogType: "article",
  },
  creative: {
    title: "الأعمال الإبداعية والمرئية — محمود علي",
    description:
      "أنظمة بصرية وحملات إبداعية ومحتوى YouTube مدعوم بالذكاء الاصطناعي لمحمود علي.",
    ogType: "website",
  },
  about: {
    title: "نبذة عني — محمود علي",
    description:
      "السيرة المهنية والركائز الهندسية والمهارات والشهادات الموثّقة لمحمود علي في القاهرة، مصر.",
    ogType: "profile",
  },
  contact: {
    title: "تواصل معي — محمود علي",
    description:
      "تواصل مع محمود علي لمشاريع هندسة الذكاء الاصطناعي وأتمتة الأعمال والتقنية الإبداعية.",
    ogType: "website",
  },
  notFound: {
    title: "404 — الصفحة غير موجودة | محمود علي",
    description: "تعذر العثور على الصفحة المطلوبة في الموقع.",
    ogType: "website",
  },
};
