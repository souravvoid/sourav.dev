/**
 * Single source of truth for portfolio content.
 *
 * Edit this file to update the site. Anything marked TODO needs your input.
 * Contact details are intentionally placeholders — add your own before deploying.
 */

export const site = {
  name: "Sourav",
  /** TODO: add your full name if you want it shown. */
  fullName: "Sourav",
  role: "Backend Engineer",
  location: "Uttarakhand, India",
  timeZone: "Asia/Kolkata",
  availability: "Open to backend roles",
  /** TODO: replace with your real email address. */
  email: "souravsemwal1@gmail.com",
  /** TODO: optional. Leave empty to keep it off the website. */
  phone: "",
  github: "https://github.com/souravvoid",
  linkedin: "https://www.linkedin.com/in/sourav-873471302/",
  githubHandle: "@souravvoid",
  /** Replace public/cv.pdf with your latest CV, or set to null to hide the links. */
  resume: "/cv.pdf" as string | null,
  url: "https://sourav-portfolio.vercel.app",
  description:
    "Sourav is a backend engineer from Uttarakhand, India. He builds APIs, booking backends, ID services and networking tools in Python, C++ and Java.",
} as const;

export const nav = [
  { label: "about", href: "#about" },
  { label: "work", href: "#work" },
  { label: "path", href: "#path" },
  { label: "contact", href: "#contact" },
] as const;

export const intro = {
  statement: {
    before: "I build the parts of software that have to stay ",
    emphasis: "fast, correct and quiet",
    after: " under load.",
  },
  paragraphs: [
    "I'm Sourav, a computer science student and backend engineer from Uttarakhand, India. I work across APIs, databases, sockets and the protocols in between.",
    "I've built a double-booking-proof ticket backend and a Snowflake ID generator in Python, a C++ deep packet inspection engine, and geospatial APIs. I like understanding how things work under the hood — then shipping them.",
  ],
} as const;

export const facts = [
  { value: "2028", label: "B.Tech CSE, expected", icon: "graduation" },
  { value: "06", label: "featured projects", icon: "folder" },
  { value: "Python", label: "FastAPI backends", icon: "terminal" },
] as const;

export const focus = [
  {
    title: "Backend services",
    description: "APIs, data models and services with Python, FastAPI and SQL.",
    icon: "server",
  },
  {
    title: "Low-level networking",
    description: "Packet capture, protocol parsing and TCP/IP internals in C++ and Linux.",
    icon: "network",
  },
  {
    title: "Peer-to-peer",
    description: "Direct file transfer with end-to-end encryption and concurrent I/O.",
    icon: "share",
  },
  {
    title: "AI & retrieval",
    description: "Grounded assistants with LLMs, retrieval and tool calling.",
    icon: "brain",
  },
] as const;

export const skillGroups = [
  {
    title: "backend & data",
    skills: ["FastAPI", "REST APIs", "SQLAlchemy", "PostgreSQL", "MySQL", "SQLite", "Redis"],
  },
  {
    title: "languages",
    skills: ["C++", "Java", "Python", "SQL", "Bash"],
  },
  {
    title: "networking",
    skills: ["Linux (Fedora)", "raw sockets", "libpcap", "POSIX APIs", "TCP/IP internals"],
  },
  {
    title: "security",
    skills: ["AES-256-GCM", "ECDH", "end-to-end encryption", "JWT"],
  },
  {
    title: "ai / ml",
    skills: ["LLMs", "RAG", "prompt engineering", "AI agents", "NumPy", "Pandas"],
  },
  {
    title: "tooling",
    skills: ["Git", "Docker", "VS Code", "Maven", "GDB", "Valgrind"],
  },
] as const;

export type Project = {
  title: string;
  kicker: string;
  description: string;
  tags: string[];
  href: string;
  year: string;
  glow: string;
  icon: "network" | "share" | "map" | "search" | "ticket" | "snowflake" | "briefcase";
};

export const projects: Project[] = [
  {
    title: "Mini-Snowflake",
    kicker: "Distributed ID generator, in Python",
    description:
      "Problem: distributed services need unique, time-ordered IDs. 64-bit Snowflake generator with clock-rollback handling, FastAPI + PostgreSQL demo, deterministic tests and benchmarks.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Snowflake IDs"],
    href: "https://github.com/souravvoid/mini-snowflake",
    year: "2026",
    glow: "#22d3ee",
    icon: "snowflake",
  },
  {
    title: "TicketFlow",
    kicker: "Double-booking-proof ticket backend",
    description:
      "Problem: two users can confirm the same seat. Atomic Redis holds + PostgreSQL partial unique index so only one booking wins, with mock payments and signed webhooks.",
    tags: ["Python", "FastAPI", "PostgreSQL", "Redis"],
    href: "https://github.com/souravvoid/TicketFlow",
    year: "2026",
    glow: "#f472b6",
    icon: "ticket",
  },
  {
    title: "DPI Engine",
    kicker: "Deep packet inspection, in C++",
    description:
      "Problem: what is actually on the wire? C++ engine that reads PCAP captures, extracts TLS SNI + HTTP Host, classifies traffic, and enforces blocking rules.",
    tags: ["C++", "libpcap", "Linux", "networking"],
    href: "https://github.com/souravvoid/DPI-Engine---Deep-Packet-Inspection-System",
    year: "2026",
    glow: "#34d399",
    icon: "network",
  },
  {
    title: "PeerLink",
    kicker: "Serverless P2P file transfer",
    description:
      "Problem: sending files should not need a cloud. Serverless LAN transfer with invite-code pairing, Java 21 virtual threads, and end-to-end encryption.",
    tags: ["Java 21", "JavaFX", "TCP/IP", "cryptography"],
    href: "https://github.com/souravvoid/filedrop",
    year: "2026",
    glow: "#a78bfa",
    icon: "share",
  },
  {
    title: "Job Feed Starter",
    kicker: "Fresher job feed API, in Python",
    description:
      "Problem: freshers can't find entry-level roles easily. Python/FastAPI service that cleans 325 listings, filters fresher-friendly jobs, and removes duplicates.",
    tags: ["Python", "FastAPI", "REST APIs"],
    href: "https://github.com/souravvoid/job-feed-starter",
    year: "2026",
    glow: "#60a5fa",
    icon: "briefcase",
  },
  {
    title: "Khoji",
    kicker: "Offline-first AI workspace",
    description:
      "Problem: searching your own documents offline. Local-first workspace for PDFs/DOCX/images — semantic search, flashcards and grounded chat, no internet needed.",
    tags: ["TypeScript", "local AI", "RAG", "search"],
    href: "https://github.com/souravvoid/khoji",
    year: "2026",
    glow: "#f59e0b",
    icon: "search",
  },
];

export const hackathon = {
  name: "GitKitty",
  event: "BharatCode",
  status: "in progress",
  description:
    "A Git and GitHub learning kit: cheat sheets, real-world scenarios, and Kitty — a pixel-cat Chrome extension that tours repositories and tutors you through Git.",
  tags: ["Chrome extension", "Git", "learning"],
  href: "https://github.com/souravvoid/GitKitty",
  updated: "Nov 2026",
  glow: "#fb7185",
} as const;

export const contribution = {
  name: "olake-go",
  event: "datazip-inc/olake-go",
  status: "PR open",
  description:
    "Open-source contribution: fixing MariaDB _cdc_timestamp precision — restoring microsecond timestamps for CDC streams instead of whole-second header values.",
  tags: ["Go", "MySQL", "MariaDB", "CDC"],
  href: "https://github.com/datazip-inc/olake-go/pull/1413",
  updated: "Dec 2026",
  glow: "#fb923c",
  eyebrow: "contributing · Go",
  command: "gh pr view 1413",
} as const;

export const timeline = [
  {
    title: "Independent projects",
    org: "Backend, networking & AI",
    period: "2025 — present",
    description:
      "Designing and shipping projects end to end, from wire-level packet parsing in C++ to product-facing APIs and local-first AI tooling.",
    icon: "terminal",
  },
  {
    title: "B.Tech, Computer Science & Engineering",
    org: "Graphic Era Hill University",
    period: "2024 — 2028",
    description:
      "Coursework across data structures, operating systems, DBMS, computer networks and system design.",
    icon: "graduation",
  },
  {
    title: "Self-directed backend study",
    org: "Linux · networking · cryptography",
    period: "2024 — present",
    description:
      "Learning by building: sockets, packet parsing, encryption and the fundamentals behind distributed systems.",
    icon: "book",
  },
] as const;

export const highlights = [
  {
    text: "Built a Snowflake-style ID generator in Python with clock-rollback handling, a FastAPI + PostgreSQL demo, and benchmarks.",
    source: "Mini-Snowflake",
    href: "https://github.com/souravvoid/mini-snowflake",
  },
  {
    text: "Built a ticket-booking backend where Redis locks and a PostgreSQL partial unique index prevent double bookings.",
    source: "TicketFlow",
    href: "https://github.com/souravvoid/TicketFlow",
  },
  {
    text: "Built a C++ DPI engine that classifies traffic from PCAP captures and enforces blocking rules.",
    source: "DPI Engine",
    href: "https://github.com/souravvoid/DPI-Engine---Deep-Packet-Inspection-System",
  },
  {
    text: "Shipped a zero-cloud P2P file transfer app with invite-code pairing and E2E encryption.",
    source: "PeerLink",
    href: "https://github.com/souravvoid/filedrop",
  },
  {
    text: "Built a read-only FastAPI service that cleans 325 job listings and filters fresher-friendly roles.",
    source: "job-feed-starter",
    href: "https://github.com/souravvoid/job-feed-starter",
  },
  {
    text: "Exploring local-first AI with offline semantic search and document chat.",
    source: "Khoji",
    href: "https://github.com/souravvoid/khoji",
  },
] as const;

export const contact = {
  heading: {
    before: "Let's build something ",
    emphasis: "reliable",
    after: ".",
  },
  body:
    "I'm open to backend engineering roles, internships and interesting collaborations. Email is the fastest way to reach me.",
} as const;
