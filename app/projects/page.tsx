import type { Metadata } from "next";
import Link from "next/link";
import { GitHubIcon } from "@/components/BrandIcons";
import { ProjectGrid } from "@/components/ProjectGrid";
import { getPortfolioProjects } from "@/lib/github";
import { SITE_PROFILE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Systems programming, CPU emulators, automata engines, and full-stack software projects by Jayanth Raveendra.",
};

export default async function ProjectsPage() {
  const { projects, source } = await getPortfolioProjects();

  return (
    <div className="space-y-8">
      <header className="space-y-4 border-b border-[var(--colour-border)] pb-12 pt-4">
        <p className="section-eyebrow">01 // Repositories</p>
        <h1 className="font-display text-5xl font-medium tracking-[-0.035em] leading-[1.15] pb-1 text-[var(--colour-heading)] sm:text-6xl lg:text-7xl">
          Projects<span className="text-[var(--colour-text-subtle)]">.</span>
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-[var(--colour-text-muted)] sm:text-lg">
          My stuff so far.
        </p>

        {source === "fallback" && (
          <p className="inline-block rounded border border-[var(--colour-border)] bg-[var(--colour-surface)] px-3 py-1.5 font-mono text-xs text-[var(--colour-text-muted)]">
            Showing verified snapshot data (GitHub API unavailable at build
            time).
          </p>
        )}
      </header>

      <ProjectGrid projects={projects} />

      <section
        aria-label="Repository sync and collaboration"
        className="surface-card mt-16 flex flex-col justify-between gap-8 p-8 md:flex-row md:items-center lg:p-12"
      >
        <div className="max-w-2xl space-y-2.5">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--colour-text-subtle)]">
            GitHub Sync &amp; Contact
          </p>
          <h2 className="font-display text-2xl font-medium tracking-tight text-[var(--colour-heading)] sm:text-3xl">
            How this list stays up to date.
          </h2>
          <p className="text-sm leading-relaxed text-[var(--colour-text-muted)]">
            Repositories tagged{" "}
            <code className="rounded border border-[var(--colour-border)] bg-[var(--colour-surface-muted)] px-1.5 py-0.5 font-mono text-xs text-[var(--colour-heading)]">
              portfolio
            </code>{" "}
            sync from GitHub on builds, while custom titles, descriptions, and
            categories are maintained in code. Always happy to chat about
            software engineering internships or systems work.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center shrink-0">
          <Link href="/about#contact" className="btn-primary">
            Get in Touch
          </Link>
          <a
            href={SITE_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <GitHubIcon className="h-4 w-4" />
            <span>GitHub Profile</span>
          </a>
        </div>
      </section>
    </div>
  );
}
