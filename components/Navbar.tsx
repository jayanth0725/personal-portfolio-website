"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SITE_PROFILE } from "@/lib/site-data";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
] as const;

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--colour-border)] bg-[var(--colour-bg)]/85 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-12"
      >
        <div className="flex items-center gap-3.5 sm:gap-8">
          <Link
            href="/"
            aria-label="Jayanth Raveendra, Home"
            className="inline-flex shrink-0 items-center gap-2 font-mono text-sm font-medium tracking-wider text-[var(--colour-heading)] transition-opacity hover:opacity-80"
          >
            <span>JR</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--colour-heading)]"
            />
          </Link>

          <div className="flex items-center gap-3.5 sm:gap-7">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-1 text-xs font-medium tracking-wide transition-colors sm:text-[13px] ${
                    isActive
                      ? "text-[var(--colour-heading)] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[1px] after:bg-[var(--colour-heading)]"
                      : "text-[var(--colour-text-muted)] hover:text-[var(--colour-heading)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-2 min-[460px]:flex">
            <a
              href={SITE_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              title="GitHub"
              className="btn-icon"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>

            <a
              href={SITE_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn"
              className="btn-icon"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          </div>

          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
