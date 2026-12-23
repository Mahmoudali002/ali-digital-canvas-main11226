import type { LocaleContentBundle } from "../types";
import { enArticles } from "./articles";
import { enCaseStudies } from "./case-studies";
import {
  enCertifications,
  enCreativeGallery,
  enEducation,
  enExperience,
  enLanguages,
  enNavigation,
  enSeo,
  enFaqItems,
  enServiceOffers,
  enServices,
  enSkills,
  enSocials,
  enTestimonials,
  enVideos,
  enWorkflows,
} from "./collections";
import { enProfile } from "./profile";
import { enProjects } from "./projects";

export const enContent: LocaleContentBundle = {
  locale: "en",
  profile: enProfile,
  projects: enProjects,
  caseStudies: enCaseStudies,
  articles: enArticles,
  experience: enExperience,
  education: enEducation,
  languages: enLanguages,
  skills: enSkills,
  certifications: enCertifications,
  services: enServices,
  serviceOffers: enServiceOffers,
  faqItems: enFaqItems,
  creativeGallery: enCreativeGallery,
  videos: enVideos,
  testimonials: enTestimonials,
  socials: enSocials,
  navigation: enNavigation,
  workflows: enWorkflows,
  seo: enSeo,
};
