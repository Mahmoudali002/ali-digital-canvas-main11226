import type { LocaleContentBundle } from "../types";
import { enCaseStudies } from "./case-studies";
import {
  enCertifications,
  enCreativeGallery,
  enExperience,
  enNavigation,
  enSeo,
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
  experience: enExperience,
  skills: enSkills,
  certifications: enCertifications,
  services: enServices,
  creativeGallery: enCreativeGallery,
  videos: enVideos,
  testimonials: enTestimonials,
  socials: enSocials,
  navigation: enNavigation,
  workflows: enWorkflows,
  seo: enSeo,
};
