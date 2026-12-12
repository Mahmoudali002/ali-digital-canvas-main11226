import { Github } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import SeoHead from "@/components/layout/SeoHead";
import SectionHeader from "@/components/portfolio/SectionHeader";
import ProjectCard from "@/components/projects/ProjectCard";
import { PROJECT_CATEGORIES, type ProjectCategoryId } from "@/content/types";
import { useContentRepository } from "@/content/use-content";
import { useLocale } from "@/i18n/use-locale";

type CategoryFilter = "all" | ProjectCategoryId;

function parseCategoryParam(raw: string | null): CategoryFilter {
  if (raw && (PROJECT_CATEGORIES as readonly string[]).includes(raw)) {
    return raw as ProjectCategoryId;
  }
  return "all";
}

export function ProjectsPage() {
  const { locale, t, localizedPath } = useLocale();
  const repo = useContentRepository();
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = parseCategoryParam(searchParams.get("category"));
  const allPublished = repo.getPublishedProjects(locale, "all");
  const presentCategories = allPublished.reduce<ProjectCategoryId[]>((acc, project) => {
    if (!acc.includes(project.category)) acc.push(project.category);
    return acc;
  }, []);
  const filterOptions: CategoryFilter[] = ["all", ...presentCategories];
  const filtered = repo.getPublishedProjects(locale, activeCategory);
  const githubProfile = repo.getSocials(locale).find((s) => s.id === "github");

  const handleSelectCategory = (category: CategoryFilter) => {
    if (category === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  return (
    <>
      <SeoHead routeKey="projects" />

      <section className="container-custom pt-28 pb-20 text-start">
        <SectionHeader
          as="h1"
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />

        <div
          className="mt-10 flex flex-wrap gap-2"
          role="group"
          aria-label={t.projects.filterAria}
        >
          {filterOptions.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => handleSelectCategory(category)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${
                activeCategory === category
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-surface text-muted-foreground hover:border-primary/40 hover:text-foreground"
              }`}
            >
              {t.projects.categories[category]}
            </button>
          ))}
        </div>

        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="executive-card mt-10 rounded-2xl p-8 md:p-12">
            <h2 className="font-heading text-2xl font-semibold text-foreground">
              {t.projects.emptyStateTitle}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
              {allPublished.length === 0 ? t.projects.emptyStateBody : t.projects.emptyCategoryBody}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {githubProfile && (
                <a
                  href={githubProfile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface-elevated px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{t.common.visitGitHub}</span>
                </a>
              )}
              <Link
                to={localizedPath("/contact")}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
              >
                {t.common.contactMe}
              </Link>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default ProjectsPage;
