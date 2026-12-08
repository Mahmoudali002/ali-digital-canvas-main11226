import aboutAsset from "@/assets/mahmoud-about.jpg.asset.json";
import type { LucideIcon } from "lucide-react";
import {
  Sparkles, Bot, Video, Palette, MessageSquareCode, Workflow,
  Github, Linkedin, Youtube, Mail, Instagram, Award, Briefcase,
} from "lucide-react";

export const PERSONAL = {
  name: "Mahmoud Ali",
  titles: ["Generative AI Engineer", "Prompt Engineer", "Creative Technologist"],
  tagline:
    "I build AI-powered applications, intelligent agents, workflow automation, and cinematic visual content that help businesses innovate faster.",
  email: "mahmoudali002@gmail.com",
  phone: "+201064010060",
  location: "Cairo, Egypt",
  cv: "https://drive.google.com/file/d/1lWuOhNXDV5fWC67D9L5D_qc1VIBj8qBC/view?usp=sharing",
  avatar: aboutAsset.url,
};

export const SOCIALS: { name: string; url: string; icon: LucideIcon }[] = [
  { name: "GitHub", url: "https://github.com/mahmoudali002", icon: Github },
  { name: "LinkedIn", url: "https://linkedin.com/in/mahmoudali002", icon: Linkedin },
  { name: "YouTube", url: "https://www.youtube.com/@MahmoudAli-002", icon: Youtube },
  { name: "Behance", url: "https://www.behance.net/mahmoudali002", icon: Palette },
  { name: "Instagram", url: "https://instagram.com/mahmoudali002", icon: Instagram },
  { name: "Email", url: "mailto:mahmoudali002@gmail.com", icon: Mail },
];

export const STATS = [
  { value: 20, suffix: "+", label: "AI Projects" },
  { value: 15, suffix: "+", label: "Creative Campaigns" },
  { value: 10, suffix: "+", label: "AI Applications" },
  { value: 6, suffix: "+", label: "AI Agents" },
  { value: 3, suffix: "+", label: "Years with AI" },
];

export type Service = {
  title: string;
  icon: LucideIcon;
  summary: string;
  bullets: string[];
  accent: "violet" | "cyan";
  span?: string;
};

export const SERVICES: Service[] = [
  {
    title: "AI Applications",
    icon: Sparkles,
    summary: "Custom AI-powered software and SaaS products, engineered end-to-end.",
    bullets: ["Full-stack React + Node", "LLM orchestration", "Realtime pipelines"],
    accent: "violet",
    span: "md:col-span-2",
  },
  {
    title: "AI Agents",
    icon: Bot,
    summary: "Autonomous workflow agents on Gemini, GPT, Claude and LangChain.",
    bullets: ["Multi-step reasoning", "Tool use", "Guardrails"],
    accent: "cyan",
  },
  {
    title: "AI Video Production",
    icon: Video,
    summary: "Cinematic commercials, product ads, and logo animations generated with AI.",
    bullets: ["Runway • Kling • Flux", "Storyboarding", "Post & grading"],
    accent: "violet",
  },
  {
    title: "Creative AI Design",
    icon: Palette,
    summary: "Brand identity, packaging, and product visualization powered by generative art.",
    bullets: ["Midjourney • ComfyUI", "Campaign systems", "Brand kits"],
    accent: "cyan",
    span: "md:col-span-2",
  },
  {
    title: "Prompt Engineering",
    icon: MessageSquareCode,
    summary: "Prompt optimization, reusable libraries, and structured AI workflows.",
    bullets: ["Eval frameworks", "Prompt packs", "Model routing"],
    accent: "violet",
  },
  {
    title: "Automation Systems",
    icon: Workflow,
    summary: "Business, marketing, and content automation with custom AI workflows.",
    bullets: ["Zapier • Make • n8n", "APIs", "Ops dashboards"],
    accent: "cyan",
  },
];

export const TECH_STACK: { group: string; items: string[] }[] = [
  { group: "AI & Models", items: ["Gemini", "GPT", "Claude", "LangChain", "Vision AI"] },
  { group: "Generative Media", items: ["Midjourney", "Runway", "Flux", "Kling", "ComfyUI", "CapCut"] },
  { group: "Frontend", items: ["React", "Next.js", "Tailwind", "Shadcn UI"] },
  { group: "Backend", items: ["Node.js", "Express", "Python", "PostgreSQL"] },
  { group: "Cloud & DevOps", items: ["Firebase", "Supabase", "Docker", "GitHub"] },
];

export type ProjectCategory = "AI Applications" | "AI Agents" | "Creative AI";

export type Project = {
  title: string;
  category: ProjectCategory;
  summary: string;
  stack: string[];
  image: string;
  links?: { github?: string; behance?: string; demo?: string; video?: string };
};

// Curated placeholder imagery — swap thumbs with real project artwork anytime.
const img = (seed: string) =>
  `https://images.unsplash.com/${seed}?auto=format&fit=crop&q=80&w=1200`;

export const PROJECTS: Project[] = [
  // AI Applications
  {
    title: "Video Generation with Vision AI",
    category: "AI Applications",
    summary:
      "End-to-end pipeline that turns scripts into narrated cinematic video with AI vision and generative models.",
    stack: ["Vision AI", "Runway", "Node.js", "React"],
    image: img("photo-1620712943543-bcc4688e7485"),
    links: { github: "https://github.com/mahmoudali002", demo: "#" },
  },
  {
    title: "Content Strategist Agent",
    category: "AI Applications",
    summary:
      "AI strategist that researches niches, plans content calendars, and drafts campaign-ready copy.",
    stack: ["GPT", "LangChain", "Next.js"],
    image: img("photo-1677442136019-21780ecad995"),
    links: { github: "https://github.com/mahmoudali002" },
  },
  {
    title: "CaptionCraft AI",
    category: "AI Applications",
    summary:
      "Multi-platform caption generator tuned for tone, hooks, and hashtag research.",
    stack: ["Gemini", "React", "Tailwind"],
    image: img("photo-1526374965328-7f61d4dc18c5"),
    links: { demo: "#" },
  },
  {
    title: "PromptPack",
    category: "AI Applications",
    summary:
      "Curated prompt library with categories, tagging, and one-click deployment to any LLM.",
    stack: ["Next.js", "Supabase", "GPT"],
    image: img("photo-1516110833967-0b5716ca1387"),
    links: { github: "https://github.com/mahmoudali002" },
  },
  {
    title: "AI Video Script Generator",
    category: "AI Applications",
    summary:
      "Turns product briefs into cinematic 30/60/90-second scripts with scene beats and B-roll notes.",
    stack: ["Claude", "Node.js"],
    image: img("photo-1493119508027-2b584f234d6c"),
    links: { demo: "#" },
  },
  {
    title: "Smart Proposal Builder",
    category: "AI Applications",
    summary:
      "Automates client proposals with scoping, pricing, and tailored case-study injection.",
    stack: ["GPT", "React", "PostgreSQL"],
    image: img("photo-1454165804606-c3d57bc86b40"),
    links: { github: "https://github.com/mahmoudali002" },
  },
  // AI Agents
  {
    title: "Content Strategist Agent",
    category: "AI Agents",
    summary:
      "Autonomous agent that runs weekly content ops: research, calendar, drafts, and analytics.",
    stack: ["LangChain", "Gemini"],
    image: img("photo-1620712943543-bcc4688e7485"),
    links: { github: "https://github.com/mahmoudali002" },
  },
  {
    title: "Brand Assistant",
    category: "AI Agents",
    summary:
      "On-brand copilot trained on a brand book — writes, reviews, and enforces voice.",
    stack: ["GPT", "Vector DB"],
    image: img("photo-1618005182384-a83a8bd57fbe"),
    links: { demo: "#" },
  },
  {
    title: "Workflow Builder",
    category: "AI Agents",
    summary:
      "Drag-and-drop no-code builder to compose AI workflows with tool use and memory.",
    stack: ["Next.js", "LangChain"],
    image: img("photo-1551288049-bebda4e38f71"),
    links: { github: "https://github.com/mahmoudali002" },
  },
  {
    title: "Research Assistant",
    category: "AI Agents",
    summary:
      "Deep-research agent that scours the web, cites sources, and returns structured briefs.",
    stack: ["Claude", "Playwright"],
    image: img("photo-1516321318423-f06f85e504b3"),
    links: { github: "https://github.com/mahmoudali002" },
  },
  {
    title: "Proposal Generator",
    category: "AI Agents",
    summary:
      "Agent that intakes a lead call, extracts requirements, and generates a full proposal draft.",
    stack: ["GPT", "Node.js"],
    image: img("photo-1450101499163-c8848c66ca85"),
  },
  // Creative AI
  {
    title: "RentalMarks",
    category: "Creative AI",
    summary: "Full brand identity and launch campaign for a modern rental platform.",
    stack: ["Midjourney", "Illustrator"],
    image: img("photo-1560518883-ce09059eeffa"),
    links: { behance: "https://www.behance.net/mahmoudali002" },
  },
  {
    title: "Forex Shark",
    category: "Creative AI",
    summary: "Bold financial brand system with animated logo and social kit.",
    stack: ["Flux", "After Effects"],
    image: img("photo-1611974789855-9c2a0a7236a3"),
    links: { behance: "https://www.behance.net/mahmoudali002" },
  },
  {
    title: "Ad-Master",
    category: "Creative AI",
    summary: "AI-generated ad creatives for performance marketing campaigns.",
    stack: ["Midjourney", "CapCut"],
    image: img("photo-1460925895917-afdab827c52f"),
    links: { behance: "https://www.behance.net/mahmoudali002" },
  },
  {
    title: "Al-Rayan",
    category: "Creative AI",
    summary: "Heritage-inspired identity system with generative pattern language.",
    stack: ["Midjourney", "Illustrator"],
    image: img("photo-1524504388940-b1c1722653e1"),
    links: { behance: "https://www.behance.net/mahmoudali002" },
  },
  {
    title: "Relax",
    category: "Creative AI",
    summary: "Wellness brand and packaging with dreamy AI-generated visuals.",
    stack: ["Flux", "Photoshop"],
    image: img("photo-1540555700478-4be289fbecef"),
    links: { behance: "https://www.behance.net/mahmoudali002" },
  },
  {
    title: "Al-Qadi",
    category: "Creative AI",
    summary: "Editorial campaign fusing traditional typography with modern AI art.",
    stack: ["Midjourney", "InDesign"],
    image: img("photo-1618556450994-a6a128ef0d9d"),
    links: { behance: "https://www.behance.net/mahmoudali002" },
  },
  {
    title: "Hearty",
    category: "Creative AI",
    summary: "Playful lifestyle brand rollout with AI-generated hero imagery.",
    stack: ["Midjourney", "Figma"],
    image: img("photo-1520975916090-3105956dac38"),
    links: { behance: "https://www.behance.net/mahmoudali002" },
  },
  {
    title: "Panda Beauty",
    category: "Creative AI",
    summary: "Beauty campaign with AI product visualization and social-first assets.",
    stack: ["Flux", "Kling"],
    image: img("photo-1522337360788-8b13dee7a37e"),
    links: { behance: "https://www.behance.net/mahmoudali002" },
  },
];

export const AI_WORKFLOW = [
  "Idea", "Research", "Prompt Engineering", "Generation",
  "Automation", "Deployment", "Optimization", "Business Results",
];

export const CREATIVE_PIPELINE = [
  "Research", "Concept", "Prompt Design",
  "Image Generation", "Video Animation", "Editing", "Final Delivery",
];

export const CERTIFICATIONS: { title: string; org: string; year: string; icon: LucideIcon }[] = [
  { title: "Generative AI Professional (OCI 2024)", org: "Oracle", year: "2024", icon: Award },
  { title: "Microsoft Certified: AI Fundamentals", org: "Microsoft", year: "2024", icon: Award },
  { title: "Microsoft Certified: Azure Fundamentals", org: "Microsoft", year: "2023", icon: Award },
  { title: "Prompt Engineering — DeepLearning.AI", org: "DeepLearning.AI", year: "2023", icon: Briefcase },
];

export const VIDEOS: { title: string; type: string; url: string; thumb: string }[] = [
  {
    title: "AI for Creative Professionals",
    type: "Podcast",
    url: "https://www.youtube.com/watch?v=9jLoij3DZXQ",
    thumb: img("photo-1618508050798-866938a1d870"),
  },
  {
    title: "Brand Development Process",
    type: "YouTube",
    url: "https://www.youtube.com/watch?v=LKXknw-pTTM",
    thumb: img("photo-1551288049-bebda4e38f71"),
  },
  {
    title: "Tech Launch Campaign",
    type: "Marketing",
    url: "https://www.youtube.com/watch?v=fZUSpuskDxM",
    thumb: img("photo-1493119508027-2b584f234d6c"),
  },
  {
    title: "Future of AI in Marketing",
    type: "Podcast",
    url: "https://youtu.be/C_jE0FHW6ZQ?si=IOQpMn8M3pMRR9-N",
    thumb: img("photo-1554118811-1e0d58224f24"),
  },
  {
    title: "AI Short — Design Process",
    type: "Short",
    url: "https://youtube.com/shorts/Huug1df6Xq8?si=c9fLdpmypzXom4Co",
    thumb: img("photo-1545235617-9465d2a55698"),
  },
  {
    title: "AI Short — Brand Reveal",
    type: "Short",
    url: "https://www.youtube.com/shorts/YDLYVIZwk4M",
    thumb: img("photo-1540959733332-eab4deabeeaf"),
  },
];

export const TESTIMONIALS = [
  {
    quote:
      "Mahmoud turned our fuzzy AI ambitions into a shipping product in weeks. Rare combination of engineer and designer.",
    name: "Product Lead",
    role: "SaaS Startup",
  },
  {
    quote:
      "His AI video pipeline replaced a full agency retainer. The output looks cinematic and stays perfectly on-brand.",
    name: "Marketing Director",
    role: "E-commerce Brand",
  },
  {
    quote:
      "Prompt systems that actually generalize. Mahmoud thinks in workflows, not one-off tricks.",
    name: "Head of Growth",
    role: "AI Consultancy",
  },
];

export function getYoutubeId(url: string): string {
  if (!url) return "";
  const rx = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const m = url.match(rx);
  if (m && m[2]?.length === 11) return m[2];
  const shorts = url.match(/shorts\/([^?&#]+)/);
  if (shorts && shorts[1]) return shorts[1];
  return "";
}