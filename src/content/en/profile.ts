import type { ProfileContent } from "../types";

export const enProfile: ProfileContent = {
  name: "Mahmoud Ali",
  monogram: "MA",
  titles: ["Generative AI Engineer", "Prompt Engineer", "Creative Technologist"],
  tagline:
    "I build AI-powered applications, intelligent agents, workflow automation, and creative AI media systems for modern teams and brands.",
  bio:
    "I'm Mahmoud Ali — a Generative AI Engineer and Creative Technologist based in Cairo, Egypt. My work bridges software engineering, prompt architecture, workflow automation, and AI-assisted visual production.",
  location: "Cairo, Egypt",
  email: "mahmoudali002@gmail.com",
  phone: "+201064010060",
  cvUrl: "https://drive.google.com/file/d/1lWuOhNXDV5fWC67D9L5D_qc1VIBj8qBC/view?usp=sharing",
  portrait: {
    src: "/images/portrait/mahmoud-about.jpg",
    alt: "Portrait of Mahmoud Ali",
    width: 896,
    height: 1200,
  },
  pillars: [
    { title: "Software Engineering", description: "Maintainable web applications built with React, TypeScript, Node.js, and Python." },
    { title: "Generative AI Systems", description: "Prompt architecture, LLM orchestration, agent workflows, and evaluation tooling." },
    { title: "Creative Technology", description: "AI-assisted brand visual systems, campaign production, and video workflows." },
    { title: "Business Automation", description: "Structured marketing, e-commerce, and content automation pipelines." },
  ],
};
