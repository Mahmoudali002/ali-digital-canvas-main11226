import type { LocaleContentBundle } from "../types";
import { arCaseStudies } from "./case-studies";
import {
  arCertifications,
  arCreativeGallery,
  arExperience,
  arNavigation,
  arSeo,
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
  experience: arExperience,
  skills: arSkills,
  certifications: arCertifications,
  services: arServices,
  creativeGallery: arCreativeGallery,
  videos: arVideos,
  testimonials: arTestimonials,
  socials: arSocials,
  navigation: arNavigation,
  workflows: arWorkflows,
  seo: arSeo,
};
