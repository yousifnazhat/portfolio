// Source of truth for the Daedalus portfolio.

export type Tag = { label: string; kind: "security" | "neutral" };
export type ArtifactImage = { src: string; fit: "cover" | "contain"; caption?: string };

export const profile = {
  name: "Yousif Nazhat",
  role: "Offensive Security Engineer",
  bio: "Completely self-taught, I strive to push the boundaries of frontier AI. My fascination lies at the intersection of ML and offensive security.",
  tagline: "Offensive-security engineer who designs.",
  wallText:
    "I keep red-team tradecraft, security tooling, and high-reliability hardware under one roof — systems built, and systems broken.",
  location: "New Brunswick, NJ",
  contact: {
    email: "yousif.snazhat@gmail.com",
    github: "https://github.com/yousifnazhat",
    linkedin: "https://www.linkedin.com/in/yousif-nazhat",
  },
};

export const stats: { n: string; k: string }[] = [
  { n: "17", k: "Unapproved disclosures found" },
  { n: "99", k: "PenPal automated tests" },
  { n: "50+", k: "Members trained" },
  { n: "12th", k: "HTB team placement" },
];

export type Artifact = {
  id: string;
  no: string;
  category: string;
  title: string;
  medium: string;
  blurb: string;
  longDescription: string;
  tags: Tag[];
  year: string;
  t: number;
  images: ArtifactImage[];
  image?: string;
  href?: string;
};

// "The Collection" — the headline exhibits.
export const collection: Artifact[] = [
  {
    id: "penpal",
    no: "No. 01",
    category: "Tooling",
    title: "PenPal",
    medium: "Python · TypeScript · enumeration engine",
    year: "2026",
    t: 5,
    images: [],
    blurb:
      "PenPal v1.0.1 — repeatable enumeration through 11 tools and 4 validated playbooks, backed by 99 automated tests and published to PyPI/npm.",
    longDescription:
      "Delivered repeatable enumeration through 11 tools and 4 validated playbooks, backed by 99 automated tests, by publishing v1.0.1 to PyPI/npm with scoped CLI/API/MCP access, masked evidence, and CodeQL-backed CI.",
    tags: [
      { label: "Python", kind: "neutral" },
      { label: "Enumeration", kind: "security" },
      { label: "MCP", kind: "neutral" },
      { label: "Open Source", kind: "neutral" },
    ],
    href: "https://github.com/yousifnazhat/penpal",
  },
  {
    id: "attack-detection-labs",
    no: "No. 02",
    category: "Red Team",
    title: "Attack & Detection Labs",
    medium: "Active Directory · credential chaining · ELK",
    year: "2025–26",
    t: 3,
    images: [{ src: "/images/attack-detection/architecture-diagram.svg", fit: "contain" }],
    blurb:
      "Full credential chains across Windows, Linux and AD — then 1,000+ captured auth events turned into ELK detection dashboards.",
    longDescription:
      "Completed enterprise credential chains across Windows, Linux and Active Directory — validated SAM/LSA/LSASS extraction, NTDS.dit dumping, Kerberos ticket import, Pass-the-Hash, SMB credential chaining and WinRM access via password-attack, credential-dumping, ticketing, access-validation and lateral-movement workflows. Captured 1,000+ authentication attempts with honeypot telemetry and transformed the events into ELK security-analytics dashboards, identifying reconnaissance and brute-force patterns.",
    tags: [
      { label: "Kerberos/NTLM", kind: "security" },
      { label: "Active Directory", kind: "security" },
      { label: "ELK", kind: "neutral" },
      { label: "Honeypot", kind: "security" },
    ],
    image: "/honeypot-lab-diagram.svg",
    href: "#collection",
  },
  {
    id: "mu-sigma",
    no: "No. 03",
    category: "Full-Stack",
    title: "Mu Sigma Alumni Platform",
    medium: "Next.js · Stripe · Supabase · Vercel",
    year: "2025",
    t: 2,
    images: [
      {
        src: "/mu-sigma-home.jpg",
        fit: "cover",
        caption:
          "The live PMD Mu Sigma Alumni Association platform — public home base for alumni to reconnect, support the Impact Fund, and browse the event archive.",
      },
    ],
    blurb:
      "A deployed alumni platform — 10 pages, 3 server APIs, idempotent Stripe webhooks across 6 event types, server-side secret isolation and donor-privacy controls.",
    longDescription:
      "Enabled donations and live reporting across 10 pages and 3 server APIs by integrating Stripe Checkout, signed/idempotent webhooks for 6 event types, Supabase persistence, server-side secret isolation, and donor privacy controls.",
    tags: [
      { label: "Next.js", kind: "neutral" },
      { label: "TypeScript", kind: "neutral" },
      { label: "Stripe", kind: "neutral" },
      { label: "Supabase", kind: "neutral" },
    ],
    href: "https://github.com/yousifnazhat",
  },
  {
    id: "project-daedalus",
    no: "No. 04",
    category: "Hardware",
    title: "Project Daedalus",
    medium: "Avionics · NASA & Lockheed Martin",
    year: "2025",
    t: 1,
    images: [
      {
        src: "/images/daedalus/plane.jpg",
        fit: "cover",
        caption:
          "The Daedalus UAV airframe — Rutgers Airborne, sponsored by NASA & Lockheed Martin. I led integration of the interconnected avionics subsystems mounted inside this build.",
      },
      {
        src: "/images/daedalus/thrust-stand.jpg",
        fit: "cover",
        caption:
          "Our custom propulsion thrust stand. We bench-tested the powertrain here to validate the 1.46 thrust-to-weight ratio against the simulation before flight.",
      },
      {
        src: "/images/daedalus/ecalc-data.jpg",
        fit: "contain",
        caption:
          "eCalc propulsion modeling — the predictive baseline (motor, prop, battery, cruise) we tuned the real powertrain against to hit the target flight envelope.",
      },
    ],
    blurb:
      "Delivered integrated avionics within 5 weeks for a NASA- and Lockheed Martin-sponsored UAV through cross-team coordination and subsystem-interface validation.",
    longDescription:
      "Delivered integrated avionics within 5 weeks for a UAV sponsored by NASA and Lockheed Martin by coordinating Aerodynamics/Manufacturing teams and validating subsystem interfaces.",
    tags: [
      { label: "Embedded", kind: "neutral" },
      { label: "C/C++", kind: "neutral" },
      { label: "RISC-V", kind: "neutral" },
      { label: "Integration", kind: "neutral" },
    ],
    image: "/hero-plane.jpg",
    href: "#collection",
  },
  {
    id: "risc-v-simulator",
    no: "No. 05",
    category: "Architecture",
    title: "RISC-V Pipeline Simulator",
    medium: "C · cycle-accurate 5-stage pipeline",
    year: "2026",
    t: 4,
    images: [{ src: "/riscv-pipeline-diagram.svg", fit: "contain" }],
    blurb:
      "A cycle-accurate, 5-stage pipelined RISC-V processor with a configurable set-associative cache — 100% execution fidelity across the RV64I subset.",
    longDescription:
      "A complete simulation of a pipelined RISC-V processor, faithfully modeling execution of an RV64I subset. Five classic stages — Fetch, Decode, Execute, Memory, Writeback — drive a set-associative cache (64-byte blocks, configurable associativity, LRU eviction, write-back with dirty bits). Cycle-accurate timing and realistic memory latency yield 100% execution fidelity for memory and arithmetic operations.",
    tags: [
      { label: "C", kind: "neutral" },
      { label: "Computer Architecture", kind: "neutral" },
      { label: "Cache", kind: "neutral" },
      { label: "RV64I", kind: "neutral" },
    ],
    image: "/riscv-pipeline-diagram.svg",
  },
];

// "The Atelier" — roles & appointments.
export type Appointment = {
  role: string;
  org: string;
  period: string;
  location: string;
  kind: "security" | "hardware" | "leadership";
  bullets: string[];
};

export const atelier: Appointment[] = [
  {
    role: "AI Red Teamer",
    org: "10a Labs",
    period: "Aug 2026 – Present",
    location: "Remote",
    kind: "security",
    bullets: [
      "Prompted client remediation after exposing 17 unapproved disclosures for a frontier AI lab client by testing over-the-wall (need-to-know) and aggregation leakage through retrieval connectors and comparing direct/shared-access permissions against owner-connector controls.",
      "Exposed distillation-protection and API-integrity gaps in pre-release frontier models by combining chain-of-thought (CoT) extraction with signature-test suites covering signature-validation bypasses and signed-reasoning replay.",
      "Developed adversary-emulation test cases targeting prompt injection and skill-scanner bypasses by combining context switching and context-window overflow across conversation threads to test system and developer instruction precedence, tool calling, retrieval, and persistent memory.",
      "Documented harmful-response findings while evaluating 4 models to support cyber-misuse prevention by probing AI refusals against CBRN-related requests and malicious uses of return-oriented programming (ROP), preserving response transcripts for safety review.",
      "Delivered evidence-backed AI safety and content safety assessments by grading findings against client safety policies and client and in-house harm taxonomies, documenting classifier evasion, refusal behavior, and permission boundaries, and justifying severity with conversation evidence to guide mitigation priorities.",
    ],
  },
  {
    role: "Offensive Security & AI Engineering Intern | Y Combinator S26",
    org: "GUILD · AI-Native Defense Manufacturing",
    period: "Sep 2026 – May 2027",
    location: "New York, NY",
    kind: "security",
    bullets: [
      "Protected bid history and prevented invalid cancellations by implementing administrator-only controls, required cancellation reasons, and permanent audit trails; validated the workflow with simulated quote requests in development.",
      "Improved bid-tracking reliability, verified by database tests and mocked-browser tests, by automatically refreshing edited bids, removing submitted bids from the active queue, and preserving wait times.",
    ],
  },
  {
    role: "Cloud Infrastructure & Security Intern",
    org: "Schindler Group",
    period: "Jun 2026 – Aug 2026",
    location: "Morristown, NJ",
    kind: "security",
    bullets: [
      "Hardened an in-house Azure agent, restricting privilege-escalation and unauthorized agent-to-agent access paths, by executing prompt-injection tests and implementing Entra ID/Azure AI Foundry identity controls.",
      "Secured Azure LLM-integrated production servers for Group Cyber Security review by scoping identity/SAS privileges, patching configurations, and hardening operational workflows.",
    ],
  },
  {
    role: "Team Lead",
    org: "RU Cybersecurity",
    period: "Sep 2025 – Present",
    location: "New Brunswick, NJ",
    kind: "security",
    bullets: [
      "Increased project participation 30% among 50+ members by leading Red/Blue Team, SIEM, and Linux workshops and 4 simulated cyber-defense exercises on infrastructure hardening and threat mitigation.",
    ],
  },
  {
    role: "Design Team Lead",
    org: "RU Airborne, Avionics & Integration",
    period: "Jan 2025 – Present",
    location: "New Brunswick, NJ",
    kind: "hardware",
    bullets: [
      "Delivered integrated avionics within 5 weeks for a UAV sponsored by NASA and Lockheed Martin by coordinating Aerodynamics/Manufacturing teams and validating subsystem interfaces.",
    ],
  },
  {
    role: "Alumni Relations Chair",
    org: "Phi Mu Delta Fraternity",
    period: "Jan 2024 – Present",
    location: "New Brunswick, NJ",
    kind: "leadership",
    bullets: [
      "Surpassed fundraising targets by 625% through 32 local sponsors.",
    ],
  },
];

// "Competitions" — the scoreboard. Rendered as a hover-reveal index.
// Empty array renders nothing at all, so the section is always fail-safe.
export type Competition = {
  id?: string;
  name: string;
  org: string;
  result: string;
  year: string;
  detail?: string;
  thumb?: string; // optional photo shown on the main scoreboard row
  kind?: string; // "CTF" | "Hackathon" — drives the detail-page eyebrow; default CTF
};

export const competitions: Competition[] = [
  {
    id: "mt-hacks-fall-2026",
    name: "MT-haCks Fall 2026",
    org: "Major League Hacking (MLH)",
    result: "1st place",
    year: "2026",
    detail: "Intake Desk · A hospital handoff prototype we co-built",
    thumb: "/competitions/mt-hacks-intake-desk-presentation.jpg",
    kind: "Hackathon",
  },
  {
    id: "cyber-apocalypse-2026",
    name: "Cyber Apocalypse 2026 — The Salt Crown",
    org: "Hack The Box",
    // Team total per November 2026 resume; rank, solves and points per certificate.
    result: "12th / 12,000+ teams",
    year: "2026",
    detail: "136/136 challenges solved · 69,425 pts · team 1337_PwnSp4c3",
    kind: "CTF",
  },
  {
    id: "nyc-vision-hack-2026",
    name: "NYC Vision Hack v.2",
    org: "Google × AI Tinkerers",
    result: "Invited · demo'd Haven",
    year: "2026",
    detail: "Invited solo builder · 50 builders · live crowd-density demo with a 0–100 score",
    thumb: "/competitions/vision-hack-demo.jpg",
    kind: "Hackathon",
  },
];

// Deeper write-ups for competitions, keyed by Competition.id.
export type CompetitionStudy = {
  event: string;
  edition?: string;
  dates?: string;
  team?: string;
  placement?: string;
  solved?: string;
  points?: string;
  certificate?: string;
  photos?: { src: string; caption?: string }[];
  meta?: { k: string; v: string }[]; // overrides the CTF placement/solved/points/team grid
  summary?: string; // overrides the CTF-shaped meta description
  overview: string;
  highlights: { label: string; detail: string }[];
  highlightsTitle?: string; // default "Selected solves"
  stack: string[];
  stackTitle?: string; // default "Techniques"
};

export const competitionStudies: Record<string, CompetitionStudy> = {
  "mt-hacks-fall-2026": {
    event: "Intake Desk",
    placement: "1st place",
    summary:
      "First place for Intake Desk, a hospital handoff prototype we co-built. In a simulated transfer, we cut required administrative submissions from two to zero.",
    overview:
      "I placed first at MT-haCks Fall 2026 with Intake Desk, a hospital handoff prototype we co-built. Its handoff ontology linked patient records, imaging, staff assignments, and physician sign-off. That let the receiving nurse start work as soon as the transfer appeared in their inbox.",
    photos: [
      {
        src: "/competitions/mt-hacks-intake-desk-presentation.jpg",
        caption: "Presenting Intake Desk to the MT-haCks audience.",
      },
      {
        src: "/competitions/mt-hacks-intake-desk-team.jpg",
        caption: "Two teammates working side by side at their laptops during MT-haCks.",
      },
    ],
    highlightsTitle: "Inside the handoff",
    highlights: [
      {
        label: "Two submissions to zero",
        detail:
          "We replayed the same synthetic transfer in two versions. In the earlier version, an administrator had to prepare a brief and sign it before the nurse received an assignment. In the final version, the assignment appeared automatically.",
      },
      {
        label: "Physician sign-off",
        detail:
          "The nurse could send the current imaging report to the physician for review while earlier images were still on request. Signing the report kept that outstanding request visible to the team.",
      },
    ],
    stackTitle: "Built with",
    stack: ["SvelteKit", "TypeScript", "SQLite"],
  },
  "cyber-apocalypse-2026": {
    event: "Hack The Box Cyber Apocalypse 2026",
    edition: "The Salt Crown",
    dates: "24 – 29 July 2026",
    team: "1337_PwnSp4c3",
    placement: "12th of 12,000+ teams",
    solved: "136 / 136",
    points: "69,425",
    certificate: "/competitions/htb-cyber-apocalypse-2026-certificate.jpg",
    overview:
      "Hack The Box's flagship annual CTF. Our team cleared the entire board — 136 of 136 challenges — for 69,425 points and 12th place out of 12,000+ teams. The track I spent most of the week on was the AI/agent-security category: attacking LLM-driven agents the way you would any other privileged system — through their policies, their memory, and their supply chain.",
    highlights: [
      {
        label: "Agent policy bypass",
        detail:
          "Reached protected loopback APIs within a 3-minute reset window by bypassing an LLM skill scanner, mutating agent-controlled egress/permission policies, and chaining trusted skills.",
      },
      {
        label: "Memory poisoning → BOLA exfil",
        detail:
          "Exfiltrated a cross-account ledger record with a 2-turn prompt chain by poisoning persistent agent memory and exploiting broken object-level authorization in a model-selected tool call.",
      },
      {
        label: "AI supply-chain forensics",
        detail:
          "Reconstructed an AI supply-chain compromise from 6 Base64/XOR fragments by recovering a deleted skill from Git history and tracing memory poisoning/browser-data beacons without executing malicious JavaScript.",
      },
    ],
    stack: [
      "LLM Agent Security",
      "Prompt Injection",
      "Memory Poisoning",
      "BOLA",
      "Supply-Chain Forensics",
      "Git Forensics",
      "Base64 / XOR",
    ],
  },
  "nyc-vision-hack-2026": {
    event: "NYC Vision Hack v.2",
    dates: "2026 · New York City",
    summary:
      "Invited solo builder at NYC Vision Hack v.2, hosted by Google and AI Tinkerers NYC with 50 builders; delivered Haven’s live crowd-density demo with a 0–100 score.",
    meta: [
      { k: "Role", v: "Invited builder · solo" },
      { k: "Format", v: "50 builders · on-site sprint" },
      { k: "Hosts", v: "Google × AI Tinkerers NYC" },
      { k: "Project", v: "Haven" },
    ],
    photos: [
      {
        src: "/competitions/vision-hack-demo.jpg",
        caption:
          "Demoing Haven, a live crowd-density read of NYC DOT traffic-camera feeds.",
      },
      {
        src: "/competitions/vision-hack-team.jpg",
        caption: "On-site in the NYC Vision Hack v.2 build room.",
      },
    ],
    overview:
      "As an invited solo builder at NYC Vision Hack v.2, hosted by Google and AI Tinkerers NYC with 50 builders, I delivered Haven’s live crowd-density demo with a 0–100 score by combining NYC DOT camera feeds, Roboflow pedestrian/vehicle detection, and a FastAPI service on Google Cloud Run.",
    highlightsTitle: "What I built",
    highlights: [
      {
        label: "The read",
        detail:
          "Turns live NYC DOT traffic-camera feeds into one 0-100 crowd-density score, detecting pedestrians, cars, buses, and trucks in real time and separating busy corners from quiet streets.",
      },
      {
        label: "Model selection",
        detail:
          "Picked a detector on Roboflow that holds up on real DOT footage (oblique angles, low resolution, dense overlapping crowds), because everything downstream depends on that read being right.",
      },
      {
        label: "Designed from the user in",
        detail:
          "Worked backwards from the person deciding, in three seconds, whether to change streets, including what happens when signal drops underground right as the answer matters most.",
      },
      {
        label: "Live demo delivered",
        detail:
          "Delivered Haven’s live crowd-density demo with a 0–100 score by combining NYC DOT camera feeds, Roboflow pedestrian/vehicle detection, and a FastAPI service on Google Cloud Run.",
      },
    ],
    stackTitle: "Stack",
    stack: [
      "Roboflow",
      "Computer Vision",
      "Object Detection",
      "FastAPI",
      "Google Cloud Run",
      "Python",
      "NYC DOT Cameras",
    ],
  },
};

export const skillGroups: { title: string; items: string[] }[] = [
  {
    title: "Offensive Methodology",
    items: [
      "Footprinting & Enumeration",
      "Vulnerability Assessment",
      "Password Attacks",
      "Credential Chaining",
      "Lateral Movement",
      "AD Attack Paths",
    ],
  },
  {
    title: "Auth & Windows Internals",
    items: [
      "Kerberos / NTLM",
      "SMB / WinRM / RDP",
      "NTDS.dit",
      "SAM / LSA / LSASS",
    ],
  },
  {
    title: "Detection & Tooling",
    items: [
      "Python Security Tooling",
      "Scan-Output Parsing",
      "SIEM / ELK Log Analysis",
    ],
  },
  {
    title: "Cloud & Identity",
    items: [
      "Microsoft Entra ID",
      "Azure AI Foundry",
      "Azure RBAC",
      "SAS Access Scoping",
      "Server Hardening",
    ],
  },
  {
    title: "Full-Stack",
    items: ["Next.js", "TypeScript", "React", "Supabase / PostgreSQL", "Stripe", "Vercel"],
  },
];

export const certifications = {
  inProgress: [
    "CompTIA Security+",
    "OffSec OSCP+",
    "HTB CPTS",
    "HTB COAE",
    "Microsoft SC-500",
  ],
  honors: ["Dean's List Recipient", "ISC2 NJ Chapter — Active Member"],
};

export const education = {
  school: "Rutgers University",
  degree: "B.S. Computer Science",
  minor: "Minor in Critical Intelligence",
  graduation: "Expected May 2027",
  location: "New Brunswick, NJ",
};

// ---- Case studies (the deeper exhibit pages, keyed by Artifact.id) ----
export type CaseStudy = {
  year: string;
  role: string;
  github?: string;
  live?: string;
  overview: string;
  highlights: { label: string; detail: string }[];
  stack: string[];
};

export const caseStudies: Record<string, CaseStudy> = {
  penpal: {
    year: "2026",
    role: "Creator & maintainer",
    github: "https://github.com/yousifnazhat/penpal",
    live: "https://github.com/yousifnazhat/penpal/releases/tag/v1.0.1",
    overview:
      "PenPal v1.0.1 is an open-source enumeration engine published to PyPI/npm. It delivers repeatable enumeration through 11 tools and 4 validated playbooks, backed by 99 automated tests, with scoped CLI/API/MCP access, masked evidence, and CodeQL-backed CI.",
    highlights: [
      { label: "Deterministic core", detail: "A Python engine stores scoped targets, services and pasted tool output as evidence, then explains the next authorized check — same inputs, same recommendation, every run." },
      { label: "Guided, not automated", detail: "Surfaces one primary next step plus up to two alternatives, and suppresses operator-confirmed dead ends until their supporting evidence changes or you reopen them." },
      { label: "Safe by default", detail: "Masks credential-like evidence and sensitive parameters, keeps secrets as environment references outside workspace JSON, and prints commands instead of running them — no exploits, no C2." },
      { label: "11 tools, 4 playbooks", detail: "Delivered repeatable enumeration through 11 tools and 4 validated playbooks, with scoped CLI/API/MCP access." },
      { label: "Published v1.0.1", detail: "Published to PyPI/npm, backed by 99 automated tests, masked evidence, and CodeQL-backed CI." },
    ],
    stack: ["Python", "TypeScript", "CLI", "MCP", "PI Cockpit", "Nmap XML", "JSON API", "GitHub Actions"],
  },
  "attack-detection-labs": {
    year: "2025–2026",
    role: "Red & blue team",
    overview:
      "A pair of enterprise labs that close the loop between offense and detection. On the red side: full credential chains across Windows, Linux and Active Directory. On the blue side: honeypot telemetry streamed into ELK, where the same attacker behaviors surface as detection signal.",
    highlights: [
      { label: "Credential chaining", detail: "Validated SAM/LSA/LSASS extraction, NTDS.dit dumping, Kerberos ticket import, Pass-the-Hash, SMB credential chaining and WinRM access." },
      { label: "End-to-end workflows", detail: "Executed password-attack, credential-dumping, ticketing, access-validation and lateral-movement workflows against a domain." },
      { label: "1,000+ events captured", detail: "Deployed honeypot telemetry and captured 1,000+ authentication attempts for analysis." },
      { label: "Detection dashboards", detail: "Transformed events into ELK security-analytics dashboards, identifying reconnaissance and brute-force patterns." },
    ],
    stack: ["Active Directory", "Kerberos / NTLM", "Credential Dumping", "ELK", "Honeypot Telemetry"],
  },
  "mu-sigma": {
    year: "2025",
    role: "Architect & full-stack engineer",
    github: "https://github.com/yousifnazhat",
    live: "https://musigmaalumni.vercel.app/",
    overview:
      "Enabled donations and live reporting across 10 pages and 3 server APIs by integrating Stripe Checkout, signed/idempotent webhooks for 6 event types, Supabase persistence, server-side secret isolation, and donor privacy controls.",
    highlights: [
      { label: "10 pages, 3 server APIs", detail: "A full public site plus server endpoints powering donations and live reporting." },
      { label: "Idempotent payments", detail: "Stripe Checkout for one-time and monthly gifts, with signed and idempotent webhooks across 6 event types." },
      { label: "Secret isolation", detail: "Server-side secret isolation so keys and tokens never reach the client." },
      { label: "Privacy controls", detail: "Opt-in donor-privacy controls and Supabase persistence for reporting." },
    ],
    stack: ["Next.js", "TypeScript", "React", "Supabase / PostgreSQL", "Stripe", "Vercel"],
  },
  "project-daedalus": {
    year: "2025",
    role: "Avionics design-team lead",
    overview:
      "Delivered integrated avionics within 5 weeks for a UAV sponsored by NASA and Lockheed Martin by coordinating Aerodynamics/Manufacturing teams and validating subsystem interfaces.",
    highlights: [
      { label: "Subsystem validation", detail: "Validated subsystem interfaces while coordinating Aerodynamics and Manufacturing teams." },
      { label: "5-week integration", detail: "Delivered a fully integrated system within a strict window by coordinating Aerodynamics and Manufacturing teams." },
      { label: "1.46 thrust-to-weight", detail: "Optimized propulsion to a 1.46 T/W ratio for the target flight envelope." },
      { label: "Zero critical failures", detail: "No critical failures during 130A peak-current flight operations." },
    ],
    stack: ["Embedded C/C++", "RISC-V", "Avionics Integration", "Systems Validation"],
  },
  "risc-v-simulator": {
    year: "2026",
    role: "Author",
    github: "https://github.com/yousifnazhat/riscv-pipeline-simulator",
    overview:
      "A cycle-accurate simulation of a pipelined RISC-V processor, written in C. It models a subset of the RV64I ISA across the five classic pipeline stages and pairs the datapath with a configurable set-associative cache — turning the textbook diagram into a running, testable machine.",
    highlights: [
      { label: "5-stage pipeline", detail: "Fetch, Decode, Execute, Memory and Writeback, each modeled as a discrete stage with accurate timing." },
      { label: "RV64I core ISA", detail: "Arithmetic, logical, memory (LD/SD), branch (BEQ/BNE/BLT…), and jump (JAL/JALR) instructions, plus limited ECALL." },
      { label: "Set-associative cache", detail: "64-byte blocks, configurable associativity, LRU eviction, and write-back with dirty bits — plus hit/miss statistics." },
      { label: "100% fidelity", detail: "Cycle-accurate timing and realistic memory latency give full execution fidelity for memory and arithmetic operations." },
    ],
    stack: ["C", "Makefile", "RISC-V RV64I", "Set-Associative Cache", "Computer Architecture"],
  },
};

// ---- Gilded Atelier additions ----
export const navItems = [
  { n: "01", label: "Experience", href: "#atelier" },
  ...(competitions.length
    ? [{ n: "02", label: "Competitions", href: "#competitions" }]
    : []),
  { n: "03", label: "Work", href: "#collection" },
  { n: "04", label: "Stack", href: "#arsenal" },
  { n: "05", label: "Contact", href: "#contact" },
];

export const marquee = [
  "Red Team",
  "Active Directory",
  "Credential Chaining",
  "Kerberos / NTLM",
  "ELK Detection",
  "Azure Identity",
  "Avionics Integration",
  "Full-Stack",
];

export const counters = [
  { v: 17, suffix: "", k: "Unapproved disclosures found" },
  { v: 99, suffix: "", k: "PenPal automated tests" },
  { v: 50, suffix: "+", k: "Members trained" },
  { v: 12, suffix: "th", k: "HTB team placement" },
];

export type TechItem = { name: string; slug: string | null; glyph: string | null };
const icon = (name: string, slug: string): TechItem => ({ name, slug, glyph: null });
const glyph = (name: string, g: string): TechItem => ({ name, slug: null, glyph: g });

export const stack: { title: string; items: TechItem[] }[] = [
  {
    title: "Languages",
    items: [icon("Python", "python"), icon("TypeScript", "typescript"), icon("JavaScript", "javascript"), icon("C++", "cplusplus"), icon("PHP", "php")],
  },
  {
    title: "Offensive & Security",
    items: [icon("Metasploit", "metasploit"), glyph("msfvenom", "msf"), icon("Kali Linux", "kalilinux"), icon("Wireshark", "wireshark"), icon("Burp Suite", "burpsuite")],
  },
  {
    title: "ML & Frameworks",
    items: [icon("PyTorch", "pytorch"), icon("React", "react"), icon("Next.js", "nextdotjs"), icon("Node.js", "nodedotjs")],
  },
  {
    title: "Cloud & DevOps",
    items: [icon("Docker", "docker"), glyph("Azure", "Az"), icon("Vercel", "vercel"), icon("Git", "git"), icon("Linux", "linux")],
  },
  {
    title: "Data & Detection",
    items: [icon("PostgreSQL", "postgresql"), icon("Supabase", "supabase"), icon("Elastic / ELK", "elasticsearch"), icon("Stripe", "stripe")],
  },
];

export const credentials = [
  { title: "Certifications · In Progress", items: ["CompTIA Security+", "OffSec OSCP+", "HTB CPTS", "HTB COAE", "Microsoft SC-500"] },
  { title: "Honors", items: ["Dean's List Recipient", "ISC2 NJ Chapter — Member"] },
  { title: "Education", items: ["B.S. Computer Science", "Minor in Critical Intelligence", "Rutgers · Expected May 2027"] },
];
