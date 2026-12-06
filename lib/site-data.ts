export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface HighlightItem {
  title: string;
  context: string;
  detail: string;
}

export interface CourseItem {
  code?: string;
  name: string;
  semester: string;
  focus: string;
  status: "Completed" | "Upcoming";
}

export const SITE_PROFILE = {
  name: "Jayanth Raveendra",
  headline: "Computer Science Undergrad • Systems & Software Engineering",
  shortRole: "IIIT Hyderabad CS Student",
  institution: "IIIT Hyderabad (B.Tech CSE)",
  focus: "Systems & Software Architecture",
  coreStack: "C/C++, Web Dev, Python",
  location: "Hyderabad, India",
  email: "jayanth.raveendra@students.iiit.ac.in",
  githubUrl: "https://github.com/jayanth0725",
  linkedinUrl: "https://linkedin.com/in/jayanth-raveendra-680bba376",
  availability: "Preparing for Software Engineering Internships",
  heroSummary:
    "Computer Science undergraduate at IIIT Hyderabad focused on building reliable systems from the ground up, ranging from POSIX shells, xv6 kernel scheduling, and RISC-V CPU emulation in C and Rust to typed full-stack web applications.",
  beyondCode:
    "Outside academics, I stay active with timed 5K runs (30-minute personal best), badminton, and table tennis, and I enjoy reading fiction.",
} as const;

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: "Systems & Languages",
    description:
      "Systems programming, memory management, and algorithmic problem solving.",
    items: [
      "C",
      "C++ (STL)",
      "Rust",
      "Python",
      "TypeScript",
      "RISC-V Assembly",
      "POSIX / xv6",
    ],
  },
  {
    title: "Web & Application Engineering",
    description:
      "Full-stack web interfaces, typed APIs, and database-backed services.",
    items: [
      "Next.js (App Router)",
      "React",
      "Tailwind CSS",
      "JavaScript (ES6+)",
      "MySQL",
      "REST APIs",
    ],
  },
  {
    title: "Tooling, OS & Applied AI",
    description:
      "Linux workflows, build automation, and document retrieval pipelines.",
    items: [
      "Linux (Fedora)",
      "Bash / Shell",
      "Git & GitHub Actions",
      "Makefiles",
      "LangChain",
      "ChromaDB",
    ],
  },
] as const;

export const COURSEWORK: readonly CourseItem[] = [
  {
    code: "CS0.101",
    name: "Computer Programming",
    semester: "Sem 1",
    focus:
      "Structured C programming covering pointers, dynamic memory allocation, recursion, structs, file I/O, multi-file Makefiles, and debugging with GCC, GDB, and Valgrind.",
    status: "Completed",
  },
  {
    code: "CS1.201",
    name: "Data Structures and Algorithms",
    semester: "Sem 2",
    focus:
      "Abstract data types, linked lists, stacks, queues, binary search trees, hash tables, sorting and selection, graph algorithms (DFS, Dijkstra, Bellman-Ford, MST, SCCs), AVL trees, and suffix trees.",
    status: "Completed",
  },
  {
    code: "CS6.201",
    name: "Introduction to Software Systems",
    semester: "Sem 2",
    focus:
      "Linux shell scripting (Bash, regex, awk), HTML/CSS/JavaScript web development, Python (OOP, decorators, REST APIs, Flask), version control, SDLC, and SQL CRUD.",
    status: "Completed",
  },
  {
    code: "CS2.201",
    name: "Computer Systems Organization",
    semester: "Sem 2",
    focus:
      "Von Neumann architecture, CISC/RISC ISAs and assembly mapping, ALU and pipelined processor design with hazard resolution, system calls, multi-core scheduling, and virtual memory.",
    status: "Completed",
  },
  {
    code: "CS3.301",
    name: "Operating Systems and Networks",
    semester: "Sem 3",
    focus:
      "Process and memory virtualization (scheduling, paging), concurrency with threads and locks, file systems, network technologies and security, with hands-on xv6 and socket projects.",
    status: "Completed",
  },
  {
    code: "CS6.301",
    name: "Design and Analysis of Software Systems",
    semester: "Sem 4",
    focus:
      "Modular software architecture, design patterns, requirements analysis, testing, and collaborative software engineering.",
    status: "Upcoming",
  },
] as const;

export const ENGINEERING_HIGHLIGHTS: readonly HighlightItem[] = [
  {
    title: "From-Scratch Systems Builds",
    context: "C, Rust & Python",
    detail:
      "Built a custom POSIX shell alongside xv6 kernel scheduler modifications, a 32-bit RISC-V CPU emulator in Rust, and an NFA/DFA regex engine from the ground up.",
  },
  {
    title: "Hackathons & Team Prototyping",
    context: "Megathon 2025 • build2break",
    detail:
      "Worked in team sprints to ship functional full-stack and security-focused prototypes under tight deadlines, including multiplayer biometric authentication.",
  },
  {
    title: "Competitive Programming",
    context: "Codeforces • CSES • AtCoder • Lockout 2026",
    detail:
      "Regular rated contest participant practicing graph algorithms, dynamic programming, and rapid debugging under time constraints.",
  },
  {
    title: "Linux Environment & Automation",
    context: "Fedora Workstation • Bash",
    detail:
      "Maintain custom shell scripts and system utilities on Fedora Linux to automate repetitive workflows and troubleshoot environment issues.",
  },
] as const;
