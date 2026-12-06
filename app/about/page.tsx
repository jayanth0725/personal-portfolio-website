import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import {
  COURSEWORK,
  ENGINEERING_HIGHLIGHTS,
  SITE_PROFILE,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, IIIT Hyderabad CS coursework, systems programming experience, engineering highlights, and contact information for Jayanth Raveendra.",
};

export default function AboutPage() {
  return (
    <div>
      <section
        id="about"
        className="border-b border-[var(--colour-border)] pb-16 pt-4 sm:pb-20"
      >
        <p className="section-eyebrow mb-4">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--colour-heading)]"
          />
          <span>01 // Profile</span>
        </p>

        <h1 className="mb-12 font-display text-4xl font-medium tracking-[-0.03em] leading-[1.15] pb-1 text-[var(--colour-heading)] sm:text-6xl">
          About
        </h1>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <div className="surface-card overflow-hidden">
              <div className="relative aspect-square w-full bg-[var(--colour-surface-muted)]">
                <Image
                  src="/images/pfp.jpg"
                  alt="Portrait of Jayanth Raveendra"
                  width={400}
                  height={400}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-[var(--colour-border)] px-4 py-3">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--colour-text-subtle)]">
                    Profile
                  </p>
                  <p className="text-sm font-medium text-[var(--colour-heading)]">
                    {SITE_PROFILE.name}
                  </p>
                </div>
                <span className="rounded border border-[var(--colour-border)] bg-[var(--colour-surface-muted)] px-2.5 py-1 font-mono text-[11px] text-[var(--colour-text-muted)]">
                  CSE @ IIIT-H
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-base leading-relaxed text-[var(--colour-text)] sm:text-lg lg:col-span-8">
            <p>
              I am a Computer Science undergraduate at{" "}
              <strong className="font-semibold text-[var(--colour-heading)]">
                IIIT Hyderabad
              </strong>{" "}
              who enjoys understanding how software works beneath abstractions
              and building clean, dependable systems from the ground up. What
              started as early curiosity in programming has become a focused
              interest in operating systems, compilers/automata, and software
              architecture.
            </p>
            <p>
              Recently, I have built a POSIX-compliant C shell with custom xv6
              kernel scheduling, a 32-bit RISC-V emulator in Rust, and a
              from-scratch NFA/DFA regex engine in Python. Next semester, I am
              diving into{" "}
              <strong className="font-semibold text-[var(--colour-heading)]">
                Design and Analysis of Software Systems
              </strong>{" "}
              while preparing for software engineering internships.
            </p>
          </div>
        </div>
      </section>

      <section
        id="education"
        aria-labelledby="education-heading"
        className="border-b border-[var(--colour-border)] py-16 sm:py-20"
      >
        <p className="section-eyebrow mb-4">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--colour-heading)]"
          />
          <span>02 // Education &amp; Coursework</span>
        </p>

        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2
              id="education-heading"
              className="font-display text-3xl font-medium tracking-[-0.025em] sm:text-4xl"
            >
              Education &amp; Core Coursework
            </h2>
            <p className="mt-2 text-sm text-[var(--colour-text)] sm:text-base">
              IIIT Hyderabad, B.Tech in Computer Science &amp; Engineering{" "}
              <span className="text-[var(--colour-text-muted)]">
                &middot; {SITE_PROFILE.location}
              </span>
            </p>
          </div>

          <span className="inline-flex w-fit whitespace-nowrap rounded border border-[var(--colour-border)] bg-[var(--colour-surface)] px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-[var(--colour-heading)]">
            2025 - Present
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COURSEWORK.map((course) => (
            <div
              key={course.name}
              className="surface-card surface-card-interactive flex flex-col justify-between p-6"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2 border-b border-[var(--colour-border-subtle)] pb-3">
                  <span className="font-mono text-xs text-[var(--colour-text-muted)]">
                    {course.code
                      ? `${course.code} · ${course.semester}`
                      : course.semester}
                  </span>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wider ${
                      course.status === "Upcoming"
                        ? "text-[var(--colour-text-muted)]"
                        : "text-[var(--colour-heading)]"
                    }`}
                  >
                    [{course.status}]
                  </span>
                </div>
                <h3 className="mb-2 font-display text-base font-medium text-[var(--colour-heading)]">
                  {course.name}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--colour-text-muted)]">
                  {course.focus}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="highlights"
        aria-labelledby="highlights-heading"
        className="border-b border-[var(--colour-border)] py-16 sm:py-20"
      >
        <p className="section-eyebrow mb-4">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--colour-heading)]"
          />
          <span>03 // Highlights</span>
        </p>

        <h2
          id="highlights-heading"
          className="mb-10 font-display text-3xl font-medium tracking-[-0.025em] sm:text-4xl"
        >
          Engineering Highlights
        </h2>

        <div className="mb-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ENGINEERING_HIGHLIGHTS.map((item, index) => (
            <article
              key={item.title}
              className="surface-card surface-card-interactive p-7"
            >
              <div className="mb-4 flex items-center justify-between gap-2 border-b border-[var(--colour-border-subtle)] pb-3.5">
                <p className="font-mono text-xs uppercase tracking-widest text-[var(--colour-text-muted)]">
                  {item.context}
                </p>
                <span className="font-mono text-xs text-[var(--colour-heading)]">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mb-2 font-display text-lg font-medium text-[var(--colour-heading)]">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--colour-text-muted)]">
                {item.detail}
              </p>
            </article>
          ))}
        </div>

        <div className="surface-card p-7">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--colour-text-muted)]">
            Beyond Code
          </p>
          <p className="text-sm leading-relaxed text-[var(--colour-heading)] sm:text-base">
            {SITE_PROFILE.beyondCode}
          </p>
        </div>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-24 py-16 sm:py-20"
      >
        <p className="section-eyebrow mb-4">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--colour-heading)]"
          />
          <span>04 // Contact</span>
        </p>

        <h2
          id="contact-heading"
          className="mb-3 font-display text-3xl font-medium tracking-[-0.025em] sm:text-5xl"
        >
          Contact
        </h2>
        <p className="mb-12 max-w-2xl text-sm leading-relaxed text-[var(--colour-text-muted)] sm:text-base">
          Open to software engineering internship conversations, technical
          collaborations, and feedback on my projects. Drafts are preserved
          locally in your session until sent.
        </p>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5">
            <div className="surface-card space-y-3 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--colour-text-subtle)]">
                  Direct Email
                </span>
                <CopyEmailButton email={SITE_PROFILE.email} />
              </div>
              <a
                href={`mailto:${SITE_PROFILE.email}`}
                className="block overflow-x-auto whitespace-nowrap font-mono text-[11px] text-[var(--colour-heading)] hover:underline min-[390px]:text-xs sm:text-[13px]"
              >
                {SITE_PROFILE.email}
              </a>
            </div>

            <div className="divide-y divide-[var(--colour-border)] border-y border-[var(--colour-border)] font-mono text-xs">
              <a
                href={SITE_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 text-[var(--colour-text-muted)] transition-colors hover:text-[var(--colour-heading)]"
              >
                <span className="inline-flex items-center gap-2.5 uppercase tracking-wider">
                  <GitHubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-sans text-sm text-[var(--colour-heading)]">
                  @jayanth0725
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>

              <a
                href={SITE_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between py-4 text-[var(--colour-text-muted)] transition-colors hover:text-[var(--colour-heading)]"
              >
                <span className="inline-flex items-center gap-2.5 uppercase tracking-wider">
                  <LinkedInIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-sans text-sm text-[var(--colour-heading)]">
                  Jayanth Raveendra
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
