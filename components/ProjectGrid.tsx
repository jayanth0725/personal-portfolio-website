"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import type { PortfolioProject } from "@/lib/github";
import {
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/lib/project-overrides";

interface ProjectGridProps {
  projects: PortfolioProject[];
}

type FilterOption = "All" | ProjectCategory;

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<FilterOption>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categoryCounts = useMemo(() => {
    const counts = new Map<FilterOption, number>([["All", projects.length]]);
    for (const category of PROJECT_CATEGORIES) {
      counts.set(category, 0);
    }
    for (const project of projects) {
      counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
    }
    return counts;
  }, [projects]);

  const availableFilters = useMemo<FilterOption[]>(() => {
    return [
      "All",
      ...PROJECT_CATEGORIES.filter((cat) => (categoryCounts.get(cat) ?? 0) > 0),
    ];
  }, [categoryCounts]);

  const visibleProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      return (
        project.displayName.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.language.toLowerCase().includes(query) ||
        project.topics.some((topic) => topic.toLowerCase().includes(query))
      );
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-5 py-2 md:flex-row md:items-center">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center gap-1.5"
        >
          {availableFilters.map((filter) => {
            const active = selectedCategory === filter;
            const count = categoryCounts.get(filter) ?? 0;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setSelectedCategory(filter)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
                  active
                    ? "border-[var(--colour-primary)] bg-[var(--colour-primary)] text-[var(--colour-on-primary)]"
                    : "border-[var(--colour-border)] bg-[var(--colour-surface)] text-[var(--colour-text-muted)] hover:border-[var(--colour-border-hover)] hover:text-[var(--colour-heading)]"
                }`}
              >
                <span>{filter}</span>
                <span
                  className={
                    active
                      ? "opacity-80"
                      : "text-[var(--colour-text-subtle)]"
                  }
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64">
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <input
            id="project-search"
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search projects..."
            className="w-full border-0 border-b border-[var(--colour-border)] bg-transparent py-1.5 pr-14 text-sm text-[var(--colour-heading)] placeholder:text-[var(--colour-text-subtle)] focus:border-[var(--colour-heading)] focus:outline-none"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-2 font-mono text-[10px] uppercase tracking-wider text-[var(--colour-text-subtle)]"
          >
            Filter
          </span>
        </div>
      </div>

      {visibleProjects.length === 0 ? (
        <p className="surface-card p-8 text-center text-sm text-[var(--colour-text-muted)]">
          No projects matched this filter yet.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              indexLabel={`0${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
