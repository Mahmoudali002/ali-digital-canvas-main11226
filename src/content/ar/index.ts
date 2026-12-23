import type { LocaleContentBundle } from "../types";
import { arArticles } from "./articles";
import { arCaseStudies } from "./case-studies";
import {
  arCertifications,
  arCreativeGallery,
  arEducation,
  arExperience,
  arLanguages,
  arNavigation,
  arSeo,
  arFaqItems,
  arServiceOffers,
  arServices,
  arSkills,
  arSocials,
  arTestimonials,
  arVideos,
  arWorkflows,
} from "./collections";
import { arProfile } from "./profile";
import { arProjects } from "./projects";

export const arContent: LocaleContentBundle = {
  locale: "ar",
  profile: arProfile,
  projects: arProjects,
  caseStudies: arCaseStudies,
  articles: arArticles,
  experience: arExperience,
  education: arEducation,
  languages: arLanguages,
  skills: arSkills,
  certifications: arCertifications,
  services: arServices,
  serviceOffers: arServiceOffers,
  faqItems: arFaqItems,
  creativeGallery: arCreativeGallery,
  videos: arVideos,
  testimonials: arTestimonials,
  socials: arSocials,
  navigation: arNavigation,
  workflows: arWorkflows,
  seo: arSeo,
};
