import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { AppRoutes } from "@/App";
import { arContent } from "@/content/ar";
import { ContentProvider } from "@/content/ContentProvider";
import { enContent } from "@/content/en";
import { LocalContentRepository } from "@/content/repository";
import type { CaseStudyRecord, LocaleContentBundle, ProjectRecord } from "@/content/types";
import { validateContentBundle } from "@/content/validators";

const sampleFullProjectEn: ProjectRecord = {
  slug: "verified-demo-system",
  title: "Verified Demo System",
  summary: "Verified test fixture demonstrating complete published case study rendering and routing.",
  category: "ai-applications",
  status: "published",
  featured: true,
  year: "2026",
  role: "Lead Engineer",
  stack: ["React", "TypeScript", "Vite"],
  coverImage: {
    src: "/images/portrait/mahmoud-about.jpg",
    alt: "Verified local fixture image",
    width: 896,
    height: 1200,
  },
  links: {
    repository: "https://github.com/mahmoudali002/verified-demo-system",
    liveDemo: "https://example.com/verified-demo-system",
  },
  caseStudySlug: "verified-demo-system",
};

const sampleMinimalProjectEn: ProjectRecord = {
  slug: "minimal-verified-system",
  title: "Minimal Verified System",
  summary: "Verified test fixture with only core required fields to confirm empty optional sections stay hidden.",
  category: "ai-applications",
  status: "published",
  featured: false,
  stack: ["TypeScript"],
  coverImage: {
    src: "/images/portrait/mahmoud-about.jpg",
    alt: "Minimal verified local fixture image",
  },
  caseStudySlug: "minimal-verified-system",
};

const sampleFullCaseStudyEn: CaseStudyRecord = {
  slug: "verified-demo-system",
  title: "Verified Demo System",
  shortSummary: "Verified test fixture demonstrating complete published case study rendering and routing.",
  category: "ai-applications",
  status: "published",
  year: "2026",
  role: "Lead Engineer",
  client: "Internal R&D",
  objectives: ["Validate bilingual case study rendering"],
  businessProblem: "Teams needed a repeatable architecture for verified portfolio case studies.",
  proposedSolution: "Built a modular, CMS-ready repository and typed case study renderer.",
  technicalArchitecture: "React 18 + TypeScript + Vite 5 with ContentRepository abstraction.",
  toolsAndTechnologies: ["React", "TypeScript", "Vite"],
  implementationWorkflow: ["Schema definition", "Validation", "UI rendering"],
  screenshots: [
    {
      src: "/images/portrait/mahmoud-about.jpg",
      alt: "Verified fixture screenshot",
      caption: "Local verified screenshot caption",
    },
  ],
  results: ["100% validation gate pass rate in test fixtures"],
  links: {
    repository: "https://github.com/mahmoudali002/verified-demo-system",
    liveDemo: "https://example.com/verified-demo-system",
  },
  relatedSlugs: ["minimal-verified-system", "mobile-magic"],
};

const sampleMinimalCaseStudyEn: CaseStudyRecord = {
  slug: "minimal-verified-system",
  title: "Minimal Verified System",
  shortSummary: "Minimal published fixture with no screenshots, results, or external links.",
  category: "ai-applications",
  status: "published",
  businessProblem: "Documenting minimal required narrative fields cleanly.",
  proposedSolution: "Conditionally hide all unpopulated optional sections.",
  toolsAndTechnologies: ["TypeScript"],
};

function createFixtureRepo(): LocalContentRepository {
  const enBundle: LocaleContentBundle = {
    ...enContent,
    projects: [...enContent.projects, sampleFullProjectEn, sampleMinimalProjectEn],
    caseStudies: [...enContent.caseStudies, sampleFullCaseStudyEn, sampleMinimalCaseStudyEn],
  };

  const arBundle: LocaleContentBundle = {
    ...arContent,
    projects: [
      ...arContent.projects,
      { ...sampleFullProjectEn, summary: "نموذج اختباري عربي موثّق للتحقق من عرض دراسة الحالة." },
      { ...sampleMinimalProjectEn, summary: "نموذج اختباري عربي مختصر بدون أقسام اختيارية." },
    ],
    caseStudies: [
      ...arContent.caseStudies,
      {
        ...sampleFullCaseStudyEn,
        shortSummary: "نموذج اختباري عربي موثّق للتحقق من عرض دراسة الحالة الكاملة.",
        businessProblem: "تحدي اختباري موثّق باللغة العربية.",
        proposedSolution: "حل اختباري موثّق باللغة العربية.",
      },
      {
        ...sampleMinimalCaseStudyEn,
        shortSummary: "نموذج اختباري عربي مختصر بدون صور أو نتائج.",
        businessProblem: "توثيق الحقول الأساسية فقط.",
        proposedSolution: "إخفاء الأقسام الاختيارية الفارغة تلقائياً.",
      },
    ],
  };

  assert.equal(validateContentBundle(enBundle).valid, true);
  assert.equal(validateContentBundle(arBundle).valid, true);

  return new LocalContentRepository({ en: enBundle, ar: arBundle });
}

describe("Reusable Case Study system", () => {
  it("renders a full published case study in EN, preserves slug on AR switch, and excludes draft related projects", async () => {
    const user = userEvent.setup();
    const repo = createFixtureRepo();

    render(
      <ContentProvider repository={repo}>
        <MemoryRouter initialEntries={["/en/projects/verified-demo-system"]}>
          <AppRoutes />
        </MemoryRouter>
      </ContentProvider>,
    );

    assert.ok(await screen.findByRole("heading", { level: 1, name: "Verified Demo System" }));
    assert.ok(screen.getByRole("heading", { name: "Business Problem" }));
    assert.ok(screen.getByRole("heading", { name: "Verified Outcomes" }));
    assert.ok(screen.getByRole("heading", { name: "Verified Screenshots" }));
    assert.ok(screen.getByRole("link", { name: /View Repository/i }));
    assert.ok(screen.getByRole("link", { name: /Open Live Demo/i }));

    // Related projects should include published minimal-verified-system, NOT draft mobile-magic
    assert.ok(screen.getByRole("heading", { name: "Minimal Verified System" }));
    assert.equal(screen.queryByRole("heading", { name: "Mobile Magic" }), null);

    // Switch language to Arabic and confirm slug is preserved with Arabic section labels
    await user.click(screen.getByRole("button", { name: /Switch language to Arabic/i }));
    assert.equal(document.documentElement.dir, "rtl");
    assert.ok(screen.getByRole("heading", { level: 1, name: "Verified Demo System" }));
    assert.ok(screen.getByRole("heading", { name: "التحدي التجاري" }));
    assert.ok(screen.getByRole("heading", { name: "النتائج الموثّقة" }));
  });

  it("omits empty optional sections for minimal published case studies", async () => {
    const repo = createFixtureRepo();

    render(
      <ContentProvider repository={repo}>
        <MemoryRouter initialEntries={["/en/projects/minimal-verified-system"]}>
          <AppRoutes />
        </MemoryRouter>
      </ContentProvider>,
    );

    assert.ok(await screen.findByRole("heading", { level: 1, name: "Minimal Verified System" }));
    assert.ok(screen.getByRole("heading", { name: "Business Problem" }));
    assert.ok(screen.getByRole("heading", { name: "Proposed Solution" }));

    // Optional empty sections must NOT render
    assert.equal(screen.queryByRole("heading", { name: "Project Objectives" }), null);
    assert.equal(screen.queryByRole("heading", { name: "Technical Architecture" }), null);
    assert.equal(screen.queryByRole("heading", { name: "Implementation Workflow" }), null);
    assert.equal(screen.queryByRole("heading", { name: "Verified Screenshots" }), null);
    assert.equal(screen.queryByRole("heading", { name: "Verified Outcomes" }), null);
    assert.equal(screen.queryByRole("link", { name: /View Repository/i }), null);
    assert.equal(screen.queryByRole("link", { name: /Open Live Demo/i }), null);
  });
});
