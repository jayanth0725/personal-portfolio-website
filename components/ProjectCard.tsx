import { ArrowUpRight, Globe } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import type { PortfolioProject } from "@/lib/github";

interface ProjectCardProps {
  project: PortfolioProject;
  indexLabel?: string;
}

export function ProjectCard({ project, indexLabel }: ProjectCardProps) {
  return (
    <article className="surface-card surface-card-interactive flex h-full flex-col justify-between p-7">
      <div className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[var(--colour-border-subtle)] pb-3.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--colour-text-subtle)]">
            {indexLabel ? `${indexLabel} // ${project.category}` : project.category}
          </span>

          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[var(--colour-text-muted)]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: project.languageColor }}
            />
            <span>{project.language}</span>
            <span aria-hidden="true">&middot;</span>
            <span>{project.formattedDate}</span>
          </span>
        </div>

        <div className="space-y-2.5">
          <h2 className="font-display text-xl font-medium tracking-[-0.02em] text-[var(--colour-heading)]">
            {project.displayName}
          </h2>
          <p className="text-sm leading-relaxed text-[var(--colour-text-muted)]">
            {project.description}
          </p>
        </div>

        {project.topics.length > 0 && (
          <ul aria-label="Project topics" className="flex flex-wrap gap-1.5">
            {project.topics.slice(0, 6).map((topic) => (
              <li key={topic} className="mono-chip">
                {topic}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-7 flex items-center justify-between gap-4 border-t border-[var(--colour-border-subtle)] pt-4 font-mono text-xs">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[var(--colour-heading)] transition-opacity hover:opacity-75"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          <span>View Source</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        {project.homepage && (
          <a
            href={project.homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap text-[var(--colour-text-muted)] transition-colors hover:text-[var(--colour-heading)]"
          >
            <Globe className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live Demo</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
