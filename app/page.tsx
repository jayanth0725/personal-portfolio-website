import { ArrowRight, ArrowUpRight, Globe, Mail } from "lucide-react";
import Link from "next/link";
import { GitHubIcon } from "@/components/BrandIcons";
import { getPortfolioProjects } from "@/lib/github";
import { SITE_PROFILE, SKILL_GROUPS } from "@/lib/site-data";

const STACK_CODES = ["SYS", "WEB", "OPS"] as const;

export default async function HomePage() {
  const { projects } = await getPortfolioProjects();
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);
  const displayedProjects =
    featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 3);

  const profileSpecs = [
    { label: "Institution", value: SITE_PROFILE.institution },
    { label: "Focus", value: SITE_PROFILE.focus },
    { label: "Core Stack", value: SITE_PROFILE.coreStack },
    { label: "Portfolio Repos", value: `${projects.length} synced from GitHub` },
    { label: "Location", value: SITE_PROFILE.location },
  ] as const;

  return (
    <div>
      <section className="border-b border-[var(--colour-border)] pb-20 pt-6 sm:pt-12">
        <div className="mb-8 inline-flex max-w-full items-start gap-2.5 rounded-md border border-[var(--colour-border)] bg-[var(--colour-surface)] px-3 py-1.5 font-mono text-[11px] leading-snug text-[var(--colour-text-muted)] sm:items-center sm:rounded-full sm:px-3.5 sm:text-xs">
          <span
            aria-hidden="true"
            className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[var(--colour-status)] sm:mt-0"
          />
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span>{SITE_PROFILE.shortRole}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              &middot;
            </span>
            <span>{SITE_PROFILE.availability}</span>
          </span>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-5 lg:col-span-7">
            <div>
              <h1 className="font-display text-5xl font-medium tracking-[-0.035em] leading-[1.15] pb-2 text-[var(--colour-heading)] sm:text-6xl lg:text-[74px]">
                {SITE_PROFILE.name}
              </h1>
              <p className="mt-1 font-display text-xl font-normal tracking-[-0.02em] text-[var(--colour-text)] sm:text-2xl">
                {SITE_PROFILE.headline}
              </p>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--colour-text-muted)]">
              {SITE_PROFILE.heroSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href="/projects" className="btn-primary">
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link href="/about#contact" className="btn-secondary">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Get in Touch</span>
              </Link>
            </div>
          </div>

          <aside
            aria-label="Engineering profile summary"
            className="surface-card overflow-hidden font-mono text-xs lg:col-span-5"
          >
            <div className="flex items-center justify-between border-b border-[var(--colour-border)] bg-[var(--colour-surface-muted)] px-4 py-2.5">
              <span className="text-[11px] font-medium text-[var(--colour-status)]">
                &gt; jayanth@fedora ~ // profile [ready]
              </span>
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-[var(--colour-border-hover)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--colour-border-hover)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--colour-text-muted)]" />
              </div>
            </div>

            <dl className="divide-y divide-[var(--colour-border-subtle)] px-5 py-1">
              {profileSpecs.map((spec) => (
                <div key={spec.label} className="py-3">
                  <dt className="text-[10px] uppercase tracking-[0.14em] text-[var(--colour-text-subtle)]">
                    {spec.label}
                  </dt>
                  <dd className="mt-0.5 font-sans text-[13px] font-medium text-[var(--colour-heading)]">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      <section
        aria-labelledby="featured-projects-heading"
        className="border-b border-[var(--colour-border)] py-20"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-2.5">
            <p className="section-eyebrow">01 // Featured Work</p>
            <h2
              id="featured-projects-heading"
              className="font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl lg:text-5xl"
            >
              Featured Engineering Work
            </h2>
          </div>
          <p className="max-w-md text-sm text-[var(--colour-text-muted)]">
            Systems programming, emulators, and foundational tools synced from
            GitHub.
          </p>
        </div>

        <div className="divide-y divide-[var(--colour-border)]">
          {displayedProjects.map((project, index) => (
            <article key={project.id} className="py-10 first:pt-2 last:pb-2">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--colour-text-subtle)]">
                    {`0${index + 1} // ${project.category}`}
                  </span>
                </div>

                <div className="space-y-4 lg:col-span-7">
                  <div>
                    <div className="mb-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--colour-text-muted)]">
                      <span className="inline-flex items-center gap-1.5 text-[var(--colour-text)]">
                        <span
                          aria-hidden="true"
                          className="inline-block h-2 w-2 rounded-full"
                          style={{ backgroundColor: project.languageColor }}
                        />
                        {project.language}
                      </span>
                      <span aria-hidden="true">&middot;</span>
                      <span>Updated {project.formattedDate}</span>
                    </div>
                    <h3 className="font-display text-2xl font-medium tracking-[-0.025em] text-[var(--colour-heading)] sm:text-3xl">
                      {project.displayName}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--colour-text-muted)] sm:text-base">
                    {project.description}
                  </p>

                  {project.topics.length > 0 && (
                    <ul
                      aria-label="Project topics"
                      className="flex flex-wrap gap-1.5 pt-1"
                    >
                      {project.topics.slice(0, 6).map((topic) => (
                        <li key={topic} className="mono-chip">
                          {topic}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-wrap items-start gap-4 pt-1 lg:col-span-3 lg:flex-col lg:items-end lg:gap-2.5">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-xs font-medium text-[var(--colour-heading)] transition-opacity hover:opacity-75"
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
                      className="inline-flex items-center gap-1.5 whitespace-nowrap font-mono text-xs text-[var(--colour-text-muted)] transition-colors hover:text-[var(--colour-heading)]"
                    >
                      <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="skills-heading" className="py-20">
        <div className="mb-12 space-y-2.5">
          <p className="section-eyebrow">02 // Technical Stack</p>
          <h2
            id="skills-heading"
            className="font-display text-3xl font-medium tracking-[-0.03em] sm:text-4xl lg:text-5xl"
          >
            Technical Stack
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SKILL_GROUPS.map((group, index) => (
            <div
              key={group.title}
              className="surface-card surface-card-interactive flex flex-col justify-between space-y-6 p-6"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 border-b border-[var(--colour-border-subtle)] pb-3">
                  <h3 className="font-display text-base font-medium text-[var(--colour-heading)]">
                    {group.title}
                  </h3>
                  <span className="rounded border border-[var(--colour-border)] bg-[var(--colour-surface-muted)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--colour-text)]">
                    {STACK_CODES[index] ?? `0${index + 1}`}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--colour-text-muted)]">
                  {group.description}
                </p>
              </div>

              <ul className="flex flex-wrap gap-1.5">
                {group.items.map((skill) => (
                  <li key={skill} className="mono-chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
