import {
  PROJECT_OVERRIDES,
  type ProjectCategory,
} from "@/lib/project-overrides";

const GITHUB_USERNAME = "jayanth0725";
const GITHUB_ORG = "team-zero-latency";

const USER_REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`;
const ORG_REPOS_URL = `https://api.github.com/orgs/${GITHUB_ORG}/repos?per_page=100`;

const LANGUAGE_COLORS: Record<string, string> = {
  Rust: "#dea584",
  Python: "#3572a5",
  C: "#555555",
  "C++": "#f34b7d",
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "Jupyter Notebook": "#da5b0b",
  Shell: "#89e051",
  Go: "#00add8",
};

const DEFAULT_LANGUAGE_COLOR = "#71717a";

interface GitHubRepoApi {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  topics?: string[];
  updated_at: string;
  stargazers_count?: number;
  fork?: boolean;
}

export interface PortfolioProject {
  id: number;
  repoName: string;
  displayName: string;
  description: string;
  url: string;
  homepage: string | null;
  language: string;
  languageColor: string;
  topics: string[];
  updatedAtIso: string;
  formattedDate: string;
  category: ProjectCategory;
  featured: boolean;
  featuredOrder: number;
  stars: number;
}

export interface PortfolioFetchResult {
  projects: PortfolioProject[];
  source: "github" | "partial" | "fallback";
  lastUpdatedLabel: string;
}

const FALLBACK_REPOS: GitHubRepoApi[] = [
  {
    id: 1000001,
    name: "os-mini-project1",
    description:
      "Custom POSIX-compliant Unix shell written in C with pipelines, I/O redirection, and signal handling, paired with a modified xv6 RISC-V kernel implementing custom MLFQ scheduling.",
    html_url: "https://github.com/jayanth0725/os-mini-project1",
    homepage: "https://asciinema.org/a/N4IvsuAvY2DzmOGw",
    language: "C",
    topics: ["portfolio", "c", "custom-shell", "mlfq-scheduler", "posix", "riscv", "xv6"],
    updated_at: "2026-10-02T00:00:00Z",
  },
  {
    id: 1000002,
    name: "risc-v-emu",
    description:
      "Bare-metal 32-bit RISC-V (RV32I) CPU emulator written in Rust, implementing the fetch-decode-execute cycle, register file, CSRs, and memory bus.",
    html_url: "https://github.com/jayanth0725/risc-v-emu",
    homepage: "https://asciinema.org/a/cXb704srNRRqIbm0",
    language: "Rust",
    topics: ["portfolio", "emulator", "risc-v", "rust", "systems-programming"],
    updated_at: "2026-08-21T00:00:00Z",
  },
  {
    id: 1000003,
    name: "py-regex",
    description:
      "Lightweight regular expression engine in Python with a Shunting-yard parser, Thompson NFA construction, and subset-constructed DFAs with no external dependencies.",
    html_url: "https://github.com/jayanth0725/py-regex",
    homepage: null,
    language: "Python",
    topics: ["portfolio", "automata-theory", "from-scratch", "lightweight", "python", "regex"],
    updated_at: "2026-10-02T00:00:00Z",
  },
  {
    id: 1000004,
    name: "rag-pdf-chatbot",
    description:
      "Retrieval-augmented Q&A pipeline over PDF documents using LangChain and ChromaDB, running Qwen2.5-7B-Instruct in Streamlit and quantized Zephyr-7B in a notebook.",
    html_url: "https://github.com/jayanth0725/rag-pdf-chatbot",
    homepage: "https://rag-pdf-chatbot-jayanth0725.streamlit.app/",
    language: "Jupyter Notebook",
    topics: ["portfolio", "huggingface", "kaggle", "rag-chatbot", "retrieval-augmented-generation"],
    updated_at: "2026-07-19T00:00:00Z",
  },
  {
    id: 1000005,
    name: "core-game-release",
    description:
      "Multiplayer web tic-tac-toe game built with team-zero-latency using Python, HTML, CSS, and JavaScript, featuring facial-recognition authentication.",
    html_url: "https://github.com/team-zero-latency/core-game-release",
    homepage: null,
    language: "JavaScript",
    topics: [
      "portfolio",
      "biometric-authentication",
      "facial-recognition",
      "javascript",
      "multiplayer-game",
      "python",
      "web-game",
    ],
    updated_at: "2026-10-02T00:00:00Z",
  },
  {
    id: 1000006,
    name: "twixt-cli",
    description:
      "Terminal implementation of the strategy board game Twixt in C, with turn-based state management and graph-based connection validation.",
    html_url: "https://github.com/jayanth0725/twixt-cli",
    homepage: null,
    language: "C",
    topics: ["portfolio", "c", "cli-game"],
    updated_at: "2026-08-21T00:00:00Z",
  },
];

export function getLanguageColor(language: string | null): string {
  if (!language) return DEFAULT_LANGUAGE_COLOR;
  return LANGUAGE_COLORS[language] ?? DEFAULT_LANGUAGE_COLOR;
}

export function formatRepoDate(isoDate: string): string {
  if (!isoDate) return "Recently";
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return "Recently";

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

export function formatBuildTimestamp(date: Date = new Date()): string {
  const formatted = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);

  return `Last updated: ${formatted}`;
}

function formatFallbackTitle(repoName: string): string {
  return repoName
    .split(/[-_]+/)
    .map((part) => (part ? part[0].toUpperCase() + part.slice(1) : ""))
    .join(" ");
}

function inferCategory(repo: GitHubRepoApi): ProjectCategory {
  const topics = repo.topics ?? [];
  const lang = repo.language ?? "";

  if (
    topics.some((t) =>
      ["systems-programming", "xv6", "posix", "riscv", "risc-v", "emulator", "kernel", "os"].includes(
        t,
      ),
    ) ||
    lang === "C" ||
    lang === "Rust" ||
    lang === "C++"
  ) {
    return "Systems";
  }

  if (
    topics.some((t) =>
      ["rag-chatbot", "retrieval-augmented-generation", "ml", "ai", "llm", "huggingface"].includes(
        t,
      ),
    ) ||
    lang === "Jupyter Notebook"
  ) {
    return "AI / ML";
  }

  if (
    topics.some((t) =>
      ["web-game", "nextjs", "react", "typescript", "architecture", "backend", "fullstack"].includes(
        t,
      ),
    ) ||
    lang === "TypeScript" ||
    lang === "JavaScript"
  ) {
    return "Web & Architecture";
  }

  return "Tools & Games";
}

function normalizeTopics(topics: string[] | undefined): string[] {
  const seen = new Set<string>();
  const normalized: string[] = [];

  for (const rawTopic of topics ?? []) {
    const clean = rawTopic.trim().toLowerCase();
    if (!clean || clean === "portfolio" || seen.has(clean)) continue;
    seen.add(clean);
    normalized.push(clean);
  }

  return normalized;
}

function normalizeRepo(repo: GitHubRepoApi): PortfolioProject {
  const override = PROJECT_OVERRIDES[repo.name];
  const language = repo.language ?? "Multiple";
  const strippedTopics = normalizeTopics(repo.topics);
  const homepage = repo.homepage?.trim() ? repo.homepage.trim() : null;

  return {
    id: repo.id,
    repoName: repo.name,
    displayName: override?.displayName ?? formatFallbackTitle(repo.name),
    description:
      override?.description ??
      (repo.description?.trim() || "No description provided."),
    url: repo.html_url,
    homepage,
    language,
    languageColor: getLanguageColor(repo.language),
    topics: strippedTopics,
    updatedAtIso: repo.updated_at ?? "",
    formattedDate: formatRepoDate(repo.updated_at),
    category: override?.category ?? inferCategory(repo),
    featured: override?.featured ?? false,
    featuredOrder: override?.featuredOrder ?? 999,
    stars: repo.stargazers_count ?? 0,
  };
}

async function fetchRepoEndpoint(url: string): Promise<GitHubRepoApi[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "jayanth0725-portfolio-nextjs",
  };

  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    headers,
    cache: "force-cache",
    signal: AbortSignal.timeout(8000),
  });

  if (!response.ok) {
    throw new Error(`GitHub API ${response.status} for ${url}`);
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error(`Unexpected GitHub API payload for ${url}`);
  }

  return data as GitHubRepoApi[];
}

function mergeAndSortRepos(rawRepos: GitHubRepoApi[]): PortfolioProject[] {
  const seenIds = new Set<number>();
  const filtered: PortfolioProject[] = [];

  for (const repo of rawRepos) {
    if (seenIds.has(repo.id)) continue;
    const hasPortfolioTopic = (repo.topics ?? []).some(
      (topic) => topic.trim().toLowerCase() === "portfolio",
    );
    if (!hasPortfolioTopic) continue;

    seenIds.add(repo.id);
    filtered.push(normalizeRepo(repo));
  }

  return filtered.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.featuredOrder !== b.featuredOrder) {
      return a.featuredOrder - b.featuredOrder;
    }
    return b.updatedAtIso.localeCompare(a.updatedAtIso);
  });
}

export async function getPortfolioProjects(): Promise<PortfolioFetchResult> {
  const lastUpdatedLabel = formatBuildTimestamp();
  const [userResult, orgResult] = await Promise.allSettled([
    fetchRepoEndpoint(USER_REPOS_URL),
    fetchRepoEndpoint(ORG_REPOS_URL),
  ]);

  const userOk = userResult.status === "fulfilled";
  const orgOk = orgResult.status === "fulfilled";

  if (!userOk) {
    console.warn("[github] User repo fetch failed:", userResult.reason);
  }
  if (!orgOk) {
    console.warn("[github] Org repo fetch failed:", orgResult.reason);
  }

  if (!userOk && !orgOk) {
    return {
      projects: mergeAndSortRepos(FALLBACK_REPOS),
      source: "fallback",
      lastUpdatedLabel,
    };
  }

  const combined = [
    ...(userOk ? userResult.value : []),
    ...(orgOk ? orgResult.value : []),
  ];

  const projects = mergeAndSortRepos(combined);
  if (projects.length === 0) {
    return {
      projects: mergeAndSortRepos(FALLBACK_REPOS),
      source: "fallback",
      lastUpdatedLabel,
    };
  }

  return {
    projects,
    source: userOk && orgOk ? "github" : "partial",
    lastUpdatedLabel,
  };
}
