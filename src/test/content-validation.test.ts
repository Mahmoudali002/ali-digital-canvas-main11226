import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { arContent } from "@/content/ar";
import { defaultContentRepository } from "@/content/default-repository";
import { enContent } from "@/content/en";
import type { CaseStudyRecord, CertificationRecord, ProjectRecord } from "@/content/types";
import {
  validateContentBundle,
  validateCrossLocaleParity,
  validatePublishedCaseStudy,
  validatePublishedCertification,
  validatePublishedProject,
} from "@/content/validators";

describe("Content schemas, publication-state filtering, and validation rules", () => {
  it("validates production EN and AR content bundles with zero errors and full parity", () => {
    const enResult = validateContentBundle(enContent);
    const arResult = validateContentBundle(arContent);
    const parity = validateCrossLocaleParity(enContent, arContent);

    assert.equal(enResult.valid, true, JSON.stringify(enResult.issues));
    assert.equal(arResult.valid, true, JSON.stringify(arResult.issues));
    assert.equal(parity.valid, true, JSON.stringify(parity.issues));
  });

  it("hides all unverified projects, drafts, certifications, creative items, and Mobile Magic draft from public queries", () => {
    assert.equal(defaultContentRepository.getPublishedProjects("en").length, 7);
    assert.equal(defaultContentRepository.getPublishedProjects("ar").length, 7);
    assert.equal(defaultContentRepository.getPublishedCaseStudyBySlug("en", "mobile-magic"), null);
    assert.equal(defaultContentRepository.getPublishedCaseStudyBySlug("ar", "mobile-magic"), null);
    assert.equal(defaultContentRepository.getPublishedCertifications("en").length, 2);
    assert.equal(defaultContentRepository.getPublishedCertifications("ar").length, 2);
    // The Creative Lab now shows the verified Behance work: every published item
    // must carry local artwork and its own gallery URL.
    const creativeEn = defaultContentRepository.getPublishedCreativeItems("en");
    const creativeAr = defaultContentRepository.getPublishedCreativeItems("ar");
    assert.equal(creativeEn.length, 12);
    assert.equal(creativeAr.length, 12);
    for (const item of [...creativeEn, ...creativeAr]) {
      assert.ok(item.coverImage && item.coverImage.src.startsWith("/images/creative/"));
      // Items imported from Behance must link to their own gallery; original
      // generative work carries local artwork instead of an external link.
      if (item.behanceUrl) assert.ok(/behance\.net\/gallery\//.test(item.behanceUrl));
    }
    assert.equal(defaultContentRepository.getPublishedTestimonials("en").length, 0);
  });

  it("maintains the dedicated Mobile Magic case study in draft state with zero invented results", () => {
    const enMobileMagic = enContent.caseStudies.find((c) => c.slug === "mobile-magic");
    const arMobileMagic = arContent.caseStudies.find((c) => c.slug === "mobile-magic");

    assert.ok(enMobileMagic);
    assert.ok(arMobileMagic);
    assert.equal(enMobileMagic.status, "draft");
    assert.equal(arMobileMagic.status, "draft");
    assert.deepEqual(enMobileMagic.results, []);
    assert.deepEqual(enMobileMagic.ecommerceDetails?.verifiedOutcomes, []);
    assert.deepEqual(arMobileMagic.ecommerceDetails?.verifiedOutcomes, []);
    assert.ok(enMobileMagic.ecommerceDetails?.businessOverview);
    assert.ok(enMobileMagic.ecommerceDetails?.brandIdentity);
    assert.ok(enMobileMagic.ecommerceDetails?.websiteAndEcommerce);
    assert.ok(enMobileMagic.ecommerceDetails?.digitalMarketing);
    assert.ok(enMobileMagic.ecommerceDetails?.aiContentProduction);
    assert.ok(enMobileMagic.ecommerceDetails?.automation);
    assert.ok(enMobileMagic.ecommerceDetails?.technicalImplementation);
  });

  it("publishes all 11 executive services with CTAs across EN and AR", () => {
    const enServices = defaultContentRepository.getPublishedServices("en");
    const arServices = defaultContentRepository.getPublishedServices("ar");
    assert.equal(enServices.length, 11);
    assert.equal(arServices.length, 11);
    for (const service of [...enServices, ...arServices]) {
      assert.ok(service.ctaLabel.trim().length > 0);
      assert.ok(service.contactSubject.trim().length > 0);
    }
  });

  it("rejects incomplete or placeholder-backed records if marked published", () => {
    const badProject: ProjectRecord = {
      slug: "bad-project",
      title: "Bad Project",
      summary: "Too short",
      category: "ai-applications",
      status: "published",
      featured: true,
      stack: [],
      coverImage: {
        src: "https://images.unsplash.com/photo-123",
        alt: "",
      },
      links: {
        liveDemo: "#",
        repository: "https://github.com/mahmoudali002",
        behance: "https://www.behance.net/mahmoudali002",
      },
    };

    const projectIssues = validatePublishedProject(badProject);
    const codes = new Set(projectIssues.map((i) => i.code));
    assert.ok(codes.has("INCOMPLETE_SUMMARY"));
    assert.ok(codes.has("MISSING_STACK"));
    assert.ok(codes.has("MISSING_VERIFIED_COVER"));
    assert.ok(codes.has("INVALID_DEMO_URL"));
    assert.ok(codes.has("GENERIC_PROFILE_LINK"));

    const badCaseStudy: CaseStudyRecord = {
      slug: "incomplete-cs",
      title: "Incomplete Case Study",
      shortSummary: "Short",
      category: "ai-agents",
      status: "published",
      toolsAndTechnologies: [],
    };
    const csCodes = new Set(validatePublishedCaseStudy(badCaseStudy).map((i) => i.code));
    assert.ok(csCodes.has("INCOMPLETE_SUMMARY"));
    assert.ok(csCodes.has("INCOMPLETE_CASE_STUDY"));
    assert.ok(csCodes.has("MISSING_TOOLS"));

    // A verification link is optional: a listed credential without one is fine,
    // but a link that is not a real https:// URL is rejected.
    const plainCert: CertificationRecord = {
      id: "listed-cert",
      title: "Some Cert",
      organization: "Org",
      year: "2024",
      status: "published",
    };
    assert.deepEqual(validatePublishedCertification(plainCert), []);

    const badCert: CertificationRecord = {
      ...plainCert,
      id: "bad-link-cert",
      verificationUrl: "http://example.com/cert",
    };
    assert.equal(validatePublishedCertification(badCert)[0]?.code, "INVALID_VERIFICATION_URL");
  });
});
