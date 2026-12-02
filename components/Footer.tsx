import { Mail, MessageSquare } from "lucide-react";
import Link from "next/link";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { formatBuildTimestamp } from "@/lib/github";
import { SITE_PROFILE } from "@/lib/site-data";

export function Footer() {
  const year = new Date().getUTCFullYear();
  const buildTimestamp = formatBuildTimestamp();

  return (
    <footer className="mt-12 border-t border-[var(--colour-border)] bg-[var(--colour-bg)]">
      <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-6 px-6 py-10 text-center font-mono text-xs text-[var(--colour-text-muted)] sm:flex-row sm:text-left lg:px-12">
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 sm:justify-start">
          <span className="text-[var(--colour-heading)]">
            &copy; {year} {SITE_PROFILE.name}
          </span>
          <span aria-hidden="true" className="text-[var(--colour-border-hover)]">
            /
          </span>
          <span>{buildTimestamp}</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href={`mailto:${SITE_PROFILE.email}`}
            className="inline-flex items-center gap-1.5 text-[var(--colour-text-muted)] transition-colors hover:text-[var(--colour-heading)]"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            Email
          </a>

          <a
            href={SITE_PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--colour-text-muted)] transition-colors hover:text-[var(--colour-heading)]"
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            GitHub
          </a>

          <a
            href={SITE_PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--colour-text-muted)] transition-colors hover:text-[var(--colour-heading)]"
          >
            <LinkedInIcon className="h-3.5 w-3.5" />
            LinkedIn
          </a>

          <Link
            href="/about#contact"
            className="inline-flex items-center gap-1.5 text-[var(--colour-heading)] transition-opacity hover:opacity-80"
          >
            <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
            Contact Form
          </Link>
        </div>
      </div>
    </footer>
  );
}
