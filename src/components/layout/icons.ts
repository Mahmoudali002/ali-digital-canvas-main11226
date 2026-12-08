import type { LucideIcon } from "lucide-react";
import {
  Bot,
  Compass,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageSquareCode,
  Palette,
  Sparkles,
  Video,
  Workflow,
  Youtube,
} from "lucide-react";
import type { ServiceIconId, SocialIconId } from "@/content/types";

const SERVICE_ICONS: Record<ServiceIconId, LucideIcon> = {
  compass: Compass,
  sparkles: Sparkles,
  bot: Bot,
  "message-square-code": MessageSquareCode,
  video: Video,
  palette: Palette,
  workflow: Workflow,
};

const SOCIAL_ICONS: Record<SocialIconId, LucideIcon> = {
  github: Github,
  linkedin: Linkedin,
  youtube: Youtube,
  behance: Palette,
  instagram: Instagram,
  mail: Mail,
};

export function getServiceIcon(id: ServiceIconId): LucideIcon {
  return SERVICE_ICONS[id];
}

export function getSocialIcon(id: SocialIconId): LucideIcon {
  return SOCIAL_ICONS[id];
}
