import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { ProjectRecord } from "@/content/types";
import { useLocale } from "@/i18n/use-locale";

interface ProjectCardProps {
  project: ProjectRecord;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t, localizedPath } = useLocale();

  return (
    <article className="executive-card group relative flex h-full flex-col overflow-hidden rounded-2xl text-start transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40">
      <div className="flex flex-1 flex-col p-6">
        {project.role && (
          <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            {project.role}
          </div>
        )}

        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-semibold text-foreground">
            {project.caseStudySlug ? (
              <Link
                to={localizedPath(`/projects/${project.caseStudySlug}`)}
                className="transition hover:text-primary"
              >
                {project.title}
              </Link>
            ) : (
              project.title
            )}
          </h3>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

        {project.result && (
          <div className="mt-4 rounded-xl border border-primary/25 bg-primary/5 p-4">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-primary">
              {t.projects.resultLabel}
            </div>
            <p className="mt-1.5 font-heading text-base font-semibold leading-snug text-foreground">
              {project.result}
            </p>
          </div>
        )}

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

        {(project.extraLinks?.length ?? 0) > 0 && (
          <div className="mt-auto flex flex-wrap items-center gap-2 border-t border-border pt-4">
            {project.extraLinks?.map((link) => (
              <a
                key={`${link.label}-${link.href}`}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
              >
                {link.label}
                <ArrowUpRight className="h-3 w-3 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
