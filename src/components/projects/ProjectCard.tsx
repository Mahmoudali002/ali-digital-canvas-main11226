import { ExternalLink, Github, Palette } from "lucide-react";
import type { ProjectRecord } from "@/content/types";
import { useLocale } from "@/i18n/use-locale";

interface ProjectCardProps {
  project: ProjectRecord;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useLocale();

  return (
    <article className="executive-card group relative flex h-full flex-col overflow-hidden rounded-2xl p-6 text-start transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40">
      {project.role && (
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">
          {project.role}
        </span>
      )}

      <h3 className="mt-2 font-heading text-xl font-semibold text-foreground">{project.title}</h3>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>

      {project.result && (
        <div className="mt-4">
          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            {t.projects.resultLabel}
          </span>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-foreground">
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
              {link.label === "GitHub" ? (
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
              ) : link.label === "Behance" ? (
                <Palette className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default ProjectCard;
