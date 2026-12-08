import { ArrowLeft } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import SeoHead from "@/components/layout/SeoHead";
import CaseStudyView from "@/components/projects/CaseStudyView";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";

export function ProjectDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { locale, t, localizedPath } = useLocale();
  const repo = useContentRepository();

  const caseStudy = repo.getPublishedCaseStudyBySlug(locale, slug);

  if (!caseStudy) {
    return (
      <>
        <SeoHead
          routeKey="notFound"
          titleOverride={`${t.caseStudy.notFoundTitle} — ${repo.getProfile(locale).name}`}
        />
        <section className="container-custom flex min-h-[70vh] flex-col items-center justify-center pt-28 pb-20 text-center">
          <div className="executive-card max-w-lg rounded-3xl p-8 md:p-12">
            <h1 className="font-heading text-3xl font-bold text-foreground">
              {t.caseStudy.notFoundTitle}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
              {t.caseStudy.notFoundDescription}
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to={localizedPath("/projects")}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                <span>{t.caseStudy.backToProjects}</span>
              </Link>
              <Link
                to={localizedPath("/")}
                className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
              >
                {t.common.backToHome}
              </Link>
            </div>
          </div>
        </section>
      </>
    );
  }

  const profile = repo.getProfile(locale);
  const relatedProjects = repo.getRelatedProjects(locale, caseStudy.slug);

  return (
    <>
      <SeoHead
        routeKey="projectDetail"
        titleOverride={`${caseStudy.title} — ${profile.name}`}
        descriptionOverride={caseStudy.shortSummary}
        caseStudy={caseStudy}
      />
      <CaseStudyView caseStudy={caseStudy} relatedProjects={relatedProjects} />
    </>
  );
}

export default ProjectDetailPage;
