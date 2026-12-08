import { ArrowUpRight, ExternalLink, Github, Palette } from "lucide-react";
import { Link } from "react-router-dom";
import type { ProjectRecord } from "@/content/types";
import { useLocale } from "@/i18n/use-locale";

interface ProjectCardProps {
  project: ProjectRecord;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t, localizedPath } = useLocale();
  const detailPath = localizedPath(`/projects/${project.caseStudySlug ?? project.slug}`);

  return (
    <article className="executive-card group relative flex h-full flex-col overflow-hidden rounded-2xl text-start transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40">
      {project.coverImage && (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-elevated">
          <img
            src={project.coverImage.src}
            alt={project.coverImage.alt}
            width={project.coverImage.width}
            height={project.coverImage.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          <span className="absolute start-3.5 top-3.5 inline-flex items-center rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest text-white backdrop-blur">
            {t.projects.categories[project.category]}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-semibold text-foreground">{project.title}</h3>
          <span className="shrink-0 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold text-primary">
            {t.projects.statusLabels[project.status]}
          </span>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

        {project.stack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-surface-elevated px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-4">
          {project.links?.repository && (
            <a
              href={project.links.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              {t.projects.repository}
            </a>
          )}
          {project.links?.behance && (
            <a
              href={project.links.behance}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
            >
              <Palette className="h-3.5 w-3.5" aria-hidden="true" />
              {t.projects.behance}
            </a>
          )}
          {project.links?.liveDemo && (
            <a
              href={project.links.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition hover:bg-primary/15"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              {t.projects.liveDemo}
            </a>
          )}
          <Link
            to={detailPath}
            className="ms-auto inline-flex items-center gap-1 text-xs font-semibold text-primary transition hover:underline"
          >
            <span>{t.common.readCaseStudy}</span>
            <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
