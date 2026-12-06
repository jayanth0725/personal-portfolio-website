export type ProjectCategory =
  | "Systems"
  | "Web & Architecture"
  | "AI / ML"
  | "Tools & Games";

export interface ProjectOverride {
  displayName: string;
  category: ProjectCategory;
  featured?: boolean;
  featuredOrder?: number;
  description?: string;
}

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "Systems",
  "Web & Architecture",
  "AI / ML",
  "Tools & Games",
] as const;

export const PROJECT_OVERRIDES: Record<string, ProjectOverride> = {
  "os-mini-project1": {
    displayName: "POSIX Shell & xv6 Kernel Scheduler",
    category: "Systems",
    featured: true,
    featuredOrder: 1,
    description:
      "Custom POSIX-compliant Unix shell written in C with pipelines, I/O redirection, and signal handling, paired with a modified xv6 RISC-V kernel implementing custom MLFQ scheduling.",
  },
  "risc-v-emu": {
    displayName: "32-bit RISC-V CPU Emulator",
    category: "Systems",
    featured: true,
    featuredOrder: 2,
    description:
      "Bare-metal 32-bit RISC-V (RV32I) CPU emulator written in Rust, implementing the fetch-decode-execute cycle, register file, CSRs, and memory bus.",
  },
  "py-regex": {
    displayName: "From-Scratch Regex Engine",
    category: "Systems",
    featured: true,
    featuredOrder: 3,
    description:
      "Lightweight regular expression engine in Python with a Shunting-yard parser, Thompson NFA construction, and subset-constructed DFAs with no external dependencies.",
  },
  "rag-pdf-chatbot": {
    displayName: "RAG PDF Q&A Pipeline",
    category: "AI / ML",
    featuredOrder: 4,
    description:
      "Retrieval-augmented Q&A pipeline over PDF documents using LangChain and ChromaDB, running Qwen2.5-7B-Instruct in Streamlit and quantized Zephyr-7B in a notebook.",
  },
  "core-game-release": {
    displayName: "Biometric Multiplayer Tic-Tac-Toe",
    category: "Web & Architecture",
    featuredOrder: 5,
    description:
      "Multiplayer web tic-tac-toe game built with team-zero-latency using Python, HTML, CSS, and JavaScript, featuring facial-recognition authentication.",
  },
  "twixt-cli": {
    displayName: "Twixt CLI Board Game",
    category: "Tools & Games",
    featuredOrder: 6,
    description:
      "Terminal implementation of the strategy board game Twixt in C, with turn-based state management and graph-based connection validation.",
  },
};
