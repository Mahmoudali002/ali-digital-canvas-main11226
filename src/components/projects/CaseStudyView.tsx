import { ArrowLeft, CheckCircle2, ExternalLink, Github, Palette } from "lucide-react";
import { Link } from "react-router-dom";
import type { CaseStudyRecord, EcommerceCaseStudyDetails, ProjectRecord } from "@/content/types";
import { useLocale } from "@/i18n/use-locale";
import ProjectCard from "./ProjectCard";

interface CaseStudyViewProps {
  caseStudy: CaseStudyRecord;
  relatedProjects: ProjectRecord[];
}

const ECOMMERCE_SECTION_KEYS: Array<keyof Omit<EcommerceCaseStudyDetails, "verifiedBusinessResults">> = [
  "businessBackground",
  "ecommercePresence",
  "digitalMarketingStrategy",
  "aiContentCreation",
  "automationWorkflows",
  "productPresentation",
  "websiteDevelopment",
  "operationalImprovements",
];

export function CaseStudyView({ caseStudy, relatedProjects }: CaseStudyViewProps) {
  const { t, localizedPath } = useLocale();

  const metaItems: Array<{ label: string; value: string }> = [
    { label: t.caseStudy.metaCategory, value: t.projects.categories[caseStudy.category] },
    { label: t.caseStudy.metaStatus, value: t.projects.statusLabels[caseStudy.status] },
  ];
  if (caseStudy.year) metaItems.push({ label: t.caseStudy.metaYear, value: caseStudy.year });
  if (caseStudy.role) metaItems.push({ label: t.caseStudy.metaRole, value: caseStudy.role });
  if (caseStudy.client) metaItems.push({ label: t.caseStudy.metaClient, value: caseStudy.client });

  const hasLinks = Boolean(
    caseStudy.links?.repository || caseStudy.links?.liveDemo || caseStudy.links?.behance,
  );

  const documentedResults = [
    ...(caseStudy.results ?? []),
    ...(caseStudy.ecommerceDetails?.verifiedBusinessResults ?? []),
  ].filter((entry) => entry.trim().length > 0);

  const populatedEcommerceEntries = caseStudy.ecommerceDetails
    ? ECOMMERCE_SECTION_KEYS.filter((key) => Boolean(caseStudy.ecommerceDetails?.[key]?.trim()))
    : [];

  return (
    <article className="container-custom pt-32 pb-20 text-start">
      <div className="mb-8">
        <Link
          to={localizedPath("/projects")}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.caseStudy.backToProjects}</span>
        </Link>
      </div>

      <header className="rounded-[32px] border border-white/5 bg-surface p-8 md:p-12">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-accent">
            {t.projects.categories[caseStudy.category]}
          </span>
          <span className="rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary-glow">
            {t.projects.statusLabels[caseStudy.status]}
          </span>
        </div>

        <h1 className="mt-5 font-heading text-4xl font-bold leading-tight text-foreground md:text-6xl">
          {caseStudy.title}
        </h1>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {caseStudy.shortSummary}
        </p>

        <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/5 pt-6 sm:grid-cols-3 md:grid-cols-5">
          {metaItems.map((item) => (
            <div key={item.label}>
              <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">
                {item.label}
              </dt>
              <dd className="mt-1 font-heading text-sm font-semibold text-foreground">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {hasLinks && (
          <div className="mt-6 flex flex-wrap gap-3 border-t border-white/5 pt-6">
            {caseStudy.links?.liveDemo && (
              <a
                href={caseStudy.links.liveDemo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-90"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                {t.caseStudy.liveDemo}
              </a>
            )}
            {caseStudy.links?.repository && (
              <a
                href={caseStudy.links.repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/[0.08]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                {t.caseStudy.repository}
              </a>
            )}
            {caseStudy.links?.behance && (
              <a
                href={caseStudy.links.behance}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-white/[0.08]"
              >
                <Palette className="h-4 w-4" aria-hidden="true" />
                {t.caseStudy.behance}
              </a>
            )}
          </div>
        )}
      </header>

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          {caseStudy.objectives && caseStudy.objectives.length > 0 && (
            <section className="rounded-3xl border border-white/5 bg-surface p-6 md:p-8">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                {t.caseStudy.objectives}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {caseStudy.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {caseStudy.businessProblem && (
            <section className="rounded-3xl border border-white/5 bg-surface p-6 md:p-8">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                {t.caseStudy.businessProblem}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {caseStudy.businessProblem}
              </p>
            </section>
          )}

          {caseStudy.proposedSolution && (
            <section className="rounded-3xl border border-white/5 bg-surface p-6 md:p-8">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                {t.caseStudy.proposedSolution}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {caseStudy.proposedSolution}
              </p>
            </section>
          )}

          {caseStudy.technicalArchitecture && (
            <section className="rounded-3xl border border-white/5 bg-surface p-6 md:p-8">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                {t.caseStudy.technicalArchitecture}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground md:text-base">
                {caseStudy.technicalArchitecture}
              </p>
            </section>
          )}

          {populatedEcommerceEntries.length > 0 && caseStudy.ecommerceDetails && (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {populatedEcommerceEntries.map((key) => (
                <section key={key} className="rounded-3xl border border-white/5 bg-surface p-6">
                  <h2 className="font-heading text-lg font-semibold text-foreground">
                    {t.caseStudy.ecommerceSections[key]}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {caseStudy.ecommerceDetails?.[key]}
                  </p>
                </section>
              ))}
            </div>
          )}

          {caseStudy.implementationWorkflow && caseStudy.implementationWorkflow.length > 0 && (
            <section className="rounded-3xl border border-white/5 bg-surface p-6 md:p-8">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                {t.caseStudy.implementationWorkflow}
              </h2>
              <ol className="mt-5 space-y-3">
                {caseStudy.implementationWorkflow.map((step, index) => (
                  <li
                    key={step}
                    className="flex items-center gap-4 rounded-2xl border border-white/5 bg-background/60 p-4"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-primary/15 font-heading text-xs font-semibold text-primary-glow">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-sm font-medium text-foreground">{step}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {caseStudy.screenshots && caseStudy.screenshots.length > 0 && (
            <section className="rounded-3xl border border-white/5 bg-surface p-6 md:p-8">
              <h2 className="font-heading text-xl font-semibold text-foreground">
                {t.caseStudy.verifiedScreenshots}
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-6">
                {caseStudy.screenshots.map((shot) => (
                  <figure
                    key={shot.src}
                    className="overflow-hidden rounded-2xl border border-white/10 bg-black/40"
                  >
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                      className="w-full object-cover"
                    />
                    {shot.caption && (
                      <figcaption className="border-t border-white/5 px-4 py-3 text-xs text-muted-foreground">
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="space-y-6 lg:col-span-4">
          {caseStudy.toolsAndTechnologies.length > 0 && (
            <section className="rounded-3xl border border-white/5 bg-surface p-6">
              <h2 className="font-heading text-base font-semibold text-foreground">
                {t.caseStudy.toolsAndTechnologies}
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {caseStudy.toolsAndTechnologies.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </section>
          )}

          {documentedResults.length > 0 && (
            <section className="rounded-3xl border border-primary/20 bg-surface p-6">
              <h2 className="font-heading text-base font-semibold text-foreground">
                {t.caseStudy.documentedResults}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {documentedResults.map((result) => (
                  <li key={result} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary-glow" aria-hidden="true" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      {relatedProjects.length > 0 && (
        <section className="mt-16 border-t border-white/5 pt-14">
          <h2 className="font-heading text-2xl font-semibold text-foreground">
            {t.caseStudy.relatedProjects}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </section>
      )}
    </article>
  );
}

export default CaseStudyView;
