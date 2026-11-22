export interface ArchitectureDetails {
  diagramType: "svg" | "flow";
  svgDiagram?: string;
  flowSteps?: { title: string; desc: string; tag: string }[];
  keyDecisions: string[];
  takeaways: string[];
}

export interface FeaturedProject {
  id: string;
  name: string;
  repo: string;
  repoName: string;
  liveUrl?: string;
  category: "AI & Agents" | "DevOps & Cloud" | "Backend & Systems";
  badge?: string;
  isHero?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
  statsFallback: {
    stars: number;
    forks: number;
  };
  architecture: ArchitectureDetails;
}

export type SkillLevel = "Core" | "Hands-On" | "Exploring";

export interface SkillCategory {
  title: string;
  description: string;
  badge: string;
  skills: {
    name: string;
    level?: SkillLevel;
    tag?: string;
  }[];
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  role: string;
  organization?: string;
  description: string;
  highlights: string[];
  tags: string[];
  metric?: string;
}

export interface CandidateProfile {
  name: string;
  shortName: string;
  handle: string;
  headline: string;
  tagline: string;
  location: string;
  timezone: string;
  status: string;
  bio: string;
  email: string;
  resumeUrl: string;
  links: {
    github: string;
    linkedin: string;
    agenticOsDocs: string;
  };
  telemetry: {
    uptime: string;
    focus: string;
    statusBadge: string;
  };
}

export const PORTFOLIO_CONFIG = {
  EMAIL: "modimihirn@gmail.com",
  RESUME_PATH: "/resume.pdf",
  GITHUB_USERNAME: "modimihir07",
  LINKEDIN_URL: "https://www.linkedin.com/in/mihir-n-modi-632018377",
  AGENTIC_OS_DOCS: "https://modimihir07.github.io/agentic-os/",
};

export const PROFILE: CandidateProfile = {
  name: "Mihir N. Modi",
  shortName: "Mihir",
  handle: "modimihir07",
  headline: "Computer Engineering Student | Aspiring DevOps, MLOps & AI Systems Engineer",
  tagline: "Building resilient cloud infrastructure, multi-agent AI systems, and production-grade software.",
  location: "Gandhinagar, Gujarat, India",
  timezone: "Asia/Kolkata",
  status: "Building in Public • Open to DevOps / AI Engineering Roles",
  bio: "I am a computer engineering student focused on production-level systems at the intersection of AI, DevOps, and MLOps. I learn by shipping: from multi-agent orchestration platforms to AWS EKS microservices and high-concurrency backends.",
  email: PORTFOLIO_CONFIG.EMAIL,
  resumeUrl: PORTFOLIO_CONFIG.RESUME_PATH,
  links: {
    github: `https://github.com/${PORTFOLIO_CONFIG.GITHUB_USERNAME}`,
    linkedin: PORTFOLIO_CONFIG.LINKEDIN_URL,
    agenticOsDocs: PORTFOLIO_CONFIG.AGENTIC_OS_DOCS,
  },
  telemetry: {
    uptime: "ACTIVE",
    focus: "DEVOPS • MLOPS • AI SYSTEMS",
    statusBadge: "OPEN_TO_ROLES",
  },
};

export const ROTATING_ROLES: string[] = [
  "DevOps & Cloud Infrastructure",
  "Multi-Agent AI Systems",
  "MLOps & Production Backends",
  "High-Concurrency Systems",
];

export const EXPLORING_CHIPS: string[] = [
  "Kubernetes Control Plane",
  "MLOps Pipelines & Artifact Registry",
  "Autonomous Agent Orchestration",
  "Rust Systems & Relativistic Raymarching",
  "DevSecOps & Supply Chain Security",
  "CS:APP & Linux Systems Internals",
];

export const ENGINEERING_PHILOSOPHY = [
  {
    title: "Linux & Terminal First",
    desc: "Production runs on Linux. From daily driver workflows to containerized pods, systems rigor begins at the CLI.",
    tag: "SYS.KERNEL",
  },
  {
    title: "Raw Concurrency & Zero-ORM Rigor",
    desc: "Understanding database engines means mastering row-level locks, transaction isolation, and preventing TOCTOU deadlocks by hand.",
    tag: "ACID.ENGINE",
  },
  {
    title: "Zero-Cost Agent Orchestration",
    desc: "Building production-grade multi-agent swarms using local LLMs, tool protocols, and deterministic scheduling without recurring API debt.",
    tag: "AGENTIC.CORE",
  },
  {
    title: "Immutable Infrastructure as Code",
    desc: "If it is not codified in Terraform, GitOps-synced via ArgoCD, and automated in CI/CD, it does not exist in production.",
    tag: "IAC.GITOPS",
  },
];

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "agentic-os",
    name: "Agentic OS",
    repo: "https://github.com/modimihir07/agentic-os",
    repoName: "agentic-os",
    liveUrl: "https://modimihir07.github.io/agentic-os/",
    category: "AI & Agents",
    badge: "⭐ HERO SYSTEM • 7-LAYER CONTROL PLANE",
    isHero: true,
    summary:
      "A 7-layer, locally-hosted operating system and unified control plane for AI agents, orchestrating opencode (Code/DevOps), Hermes Agent (Memory/Scheduling), and Antigravity (agy) / Gemini CLI (Research) at zero subscription cost.",
    highlights: [
      "Automated multi-agent task routing across local & remote LLM runtimes",
      "15+ executable SKILL.md packs with standardized evaluation scoring",
      "Shared persistent memory via SQLite FTS5 hybrid search engine",
      "APScheduler cron daemon for background agent automations & watchdogs",
      "Token cost & inference analytics with proactive free-tier limit alerts",
      "One-click tar.gz point-in-time system and agent memory snapshots",
    ],
    stack: [
      "Python",
      "FastAPI",
      "SQLite FTS5",
      "APScheduler",
      "JavaScript",
      "Tailwind CSS",
      "Gemini CLI",
    ],
    statsFallback: {
      stars: 237,
      forks: 73,
    },
    architecture: {
      diagramType: "flow",
      flowSteps: [
        {
          title: "Layer 1: Unified CLI & Control Plane",
          desc: "Entry point accepting multi-modal user instructions, dispatching tasks through an intent parser.",
          tag: "GATEWAY",
        },
        {
          title: "Layer 2: Multi-Agent Dispatch Router",
          desc: "Dynamic task delegation between opencode, Hermes Agent, and Antigravity (agy).",
          tag: "ROUTING",
        },
        {
          title: "Layer 3: Skill Packs & Tool Registry",
          desc: "15+ capability packs using modular SKILL.md runtime execution with eval scoring.",
          tag: "SKILLS",
        },
        {
          title: "Layer 4: Persistent Memory & FTS5 Index",
          desc: "SQLite FTS5 full-text and semantic retrieval for conversation context across all agents.",
          tag: "MEMORY",
        },
        {
          title: "Layer 5: Background Cron & Watchdog",
          desc: "APScheduler engine driving autonomous tasks, health checks, and scheduled syncs.",
          tag: "DAEMON",
        },
        {
          title: "Layer 6: Token & Inference Telemetry",
          desc: "Real-time usage counters with deterministic free-tier quota guards to prevent billing spills.",
          tag: "METRICS",
        },
        {
          title: "Layer 7: Snapshot & Backup Engine",
          desc: "Deterministic tar.gz state snapshots enabling instant portability across developer machines.",
          tag: "STORAGE",
        },
      ],
      keyDecisions: [
        "Avoided vendor lock-in by designing local-first routing without proprietary proxy servers.",
        "Engineered SQLite FTS5 memory tier for zero-dependency local full-text search with sub-millisecond retrieval.",
        "Decoupled skill definitions into human-readable markdown SKILL.md specifications with verifiable unit tests.",
      ],
      takeaways: [
        "Binding agent actions to structured SKILL.md schemas and local SQLite FTS5 memory eliminates recurring API orchestration overhead.",
        "Zero subscription infrastructure drastically lowers barriers for AI engineering experimentation.",
      ],
    },
  },
  {
    id: "cloudmart-devops-project",
    name: "CloudMart DevOps Platform",
    repo: "https://github.com/modimihir07/cloudmart-devops-project",
    repoName: "cloudmart-devops-project",
    category: "DevOps & Cloud",
    badge: "AWS EKS • GITOPS • IAC",
    summary:
      "Production-grade end-to-end DevOps & AWS EKS microservices platform engineered around Infrastructure as Code, GitOps continuous delivery, and automated DevSecOps security gates.",
    highlights: [
      "Modular AWS EKS cluster provisioning with Terraform and remote S3/DynamoDB state locking",
      "Declarative continuous deployment via ArgoCD following strict GitOps pull principles",
      "Containerized microservices CI/CD pipelines with automated Docker image build & tag workflows",
      "Integrated DevSecOps static analysis and image vulnerability scanning before production promotion",
      "Prometheus & Grafana observability manifests with structured logging standards",
    ],
    stack: [
      "AWS EKS",
      "Terraform",
      "Kubernetes",
      "ArgoCD",
      "Docker",
      "DevSecOps",
      "Python",
      "GitHub Actions",
    ],
    statsFallback: {
      stars: 0,
      forks: 0,
    },
    architecture: {
      diagramType: "flow",
      flowSteps: [
        {
          title: "Infrastructure as Code (Terraform)",
          desc: "VPC, Subnets, IAM roles, Security Groups, and AWS EKS Managed Node Groups codified declaratively.",
          tag: "PROVISION",
        },
        {
          title: "Continuous Integration Pipeline",
          desc: "GitHub Actions runner executes linters, tests, builds multi-arch Docker images, and triggers scans.",
          tag: "BUILD/TEST",
        },
        {
          title: "DevSecOps Vulnerability Gate",
          desc: "Container image scan gates push to Amazon ECR; blocks release upon high/critical CVE discovery.",
          tag: "SECURITY",
        },
        {
          title: "GitOps Sync (ArgoCD)",
          desc: "ArgoCD reconciles live Kubernetes cluster state with desired state tracked in the manifest repository.",
          tag: "DELIVERY",
        },
        {
          title: "Production Cluster Observability",
          desc: "Metrics scraping via Prometheus operator, alerting rules, and Grafana dashboard visualization.",
          tag: "OBSERVE",
        },
      ],
      keyDecisions: [
        "Enforced GitOps pull model over CI push model to prevent credential leakage into CI runners.",
        "Structured Terraform into reusable modules with strict variable type constraints and remote state isolation.",
      ],
      takeaways: [
        "Demonstrated zero-downtime rolling updates on AWS EKS with properly tuned pod disruption budgets and probes.",
      ],
    },
  },
  {
    id: "digital-wallet-payment-system",
    name: "Concurrent Digital Wallet & Payment Engine",
    repo: "https://github.com/modimihir07/digital-wallet-payment-system",
    repoName: "digital-wallet-payment-system",
    category: "Backend & Systems",
    badge: "RAW JDBC • HIGH CONCURRENCY • ACID",
    summary:
      "High-integrity concurrent financial backend built from first principles using raw JDBC (no ORM) to enforce strict ACID transactional guarantees and eliminate race conditions.",
    highlights: [
      "Pessimistic row-level locking (SELECT ... FOR UPDATE) eliminating Time-of-Check to Time-of-Use (TOCTOU) races",
      "Deadlock prevention via deterministic alphanumeric account ordering during multi-wallet fund transfers",
      "Distributed idempotency key enforcement preventing double-spend and duplicate transaction replay",
      "Append-only double-entry ledger preserving absolute auditability with zero balance discrepancy",
      "Database-trigger audit logging and stress tests verified across 100 concurrent threads",
    ],
    stack: [
      "Java 17",
      "Spring Boot 3",
      "MySQL 8",
      "Raw JDBC",
      "H2 Database",
      "JUnit 5",
      "Concurrent Testing",
    ],
    statsFallback: {
      stars: 1,
      forks: 0,
    },
    architecture: {
      diagramType: "flow",
      flowSteps: [
        {
          title: "Idempotency & Request Validation",
          desc: "Inbound payment request validated against idempotency cache to reject duplicate submissions.",
          tag: "FILTER",
        },
        {
          title: "Deterministic Lock Acquisition",
          desc: "Wallets sorted by ID before acquiring pessimistic locks to mathematically prevent circular deadlock.",
          tag: "LOCKING",
        },
        {
          title: "Atomic Row-Level Update (Raw JDBC)",
          desc: "SELECT ... FOR UPDATE locks balance rows, performs precision math, and executes transactional update.",
          tag: "TRANSACTION",
        },
        {
          title: "Append-Only Double-Entry Ledger",
          desc: "Debit and credit entries recorded simultaneously in an unalterable financial transaction journal.",
          tag: "AUDIT",
        },
        {
          title: "Commit & Instant Event Dispatch",
          desc: "Transaction commits cleanly or rolls back completely on any transient fault.",
          tag: "CONSISTENCY",
        },
      ],
      keyDecisions: [
        "Intentionally stripped Spring Data JPA/Hibernate ORM to retain exact deterministic control over SQL queries and locks.",
        "Implemented deterministic account sorting (min(fromId, toId) locked first) to guarantee zero deadlocks.",
      ],
      takeaways: [
        "100 concurrent threads completed 1,000 inter-wallet transfers with 0% data corruption and 100% balance reconciliation.",
      ],
    },
  },
  {
    id: "AgriAssist-AI",
    name: "AgriAssist AI / GreenGuard AI",
    repo: "https://github.com/modimihir07/AgriAssist-AI",
    repoName: "AgriAssist-AI",
    category: "AI & Agents",
    badge: "GOOGLE SOLUTION CHALLENGE 2026",
    summary:
      "AI-powered crop disease detection & agronomy assistant built for Google Solution Challenge 2026, targeting low-connectivity farming environments with multimodal Gemini vision diagnosis and multilingual guidance.",
    highlights: [
      "Multimodal crop disease diagnosis and pest detection powered by Gemini AI",
      "Offline resilience with local caching and deterministic image fallback for low-connectivity regions",
      "Multilingual voice (Speech Recognition & TTS) and localized UI across 5+ languages",
      "Real-time OpenWeatherMap environmental context and geolocation-aware preventative guidance",
    ],
    stack: [
      "TypeScript",
      "React 19",
      "Gemini AI",
      "Express",
      "Firebase",
      "Tailwind CSS",
      "Offline Cache",
    ],
    statsFallback: {
      stars: 2,
      forks: 2,
    },
    architecture: {
      diagramType: "flow",
      flowSteps: [
        {
          title: "Field Image Capture & Hashing",
          desc: "Farmer captures or uploads crop leaf symptoms with client-side preprocessing and deterministic image hashing.",
          tag: "CLIENT",
        },
        {
          title: "Connectivity Check & Local Cache",
          desc: "Uses local cache and pre-cached disease references when offline; streams to Express/Gemini API when online.",
          tag: "OFFLINE",
        },
        {
          title: "Multimodal Gemini Diagnosis Pipeline",
          desc: "Visual inference paired with OpenWeatherMap and geolocation context for pathogen classification.",
          tag: "INFERENCE",
        },
        {
          title: "Multilingual & Voice Advisory",
          desc: "Generates treatment steps rendered across 5+ languages with browser Speech Recognition and TTS output.",
          tag: "ADVISORY",
        },
      ],
      keyDecisions: [
        "Adopted local caching and pre-cached disease datasets on the TypeScript/React client to remain usable during field outages.",
        "Combined structured Gemini responses with Firebase Auth, OpenWeatherMap context, and voice accessibility.",
      ],
      takeaways: [
        "Combining multimodal Gemini vision with offline local caching and multilingual voice output makes agronomy guidance usable in low-connectivity environments.",
      ],
    },
  },
  {
    id: "BlackHole-Simulation_Using_Rust",
    name: "Black Hole Relativistic Physics Simulation",
    repo: "https://github.com/modimihir07/BlackHole-Simulation_Using_Rust",
    repoName: "BlackHole-Simulation_Using_Rust",
    category: "Backend & Systems",
    badge: "RUST • COMPUTATIONAL PHYSICS • RAYMARCHING",
    summary:
      "High-performance computational physics simulation exploring relativistic photon ray tracing and gravitational lensing around a black hole using memory-safe systems programming in Rust.",
    highlights: [
      "Numerical geodesic integration for gravitational lensing around a spinning black hole",
      "Accretion disk rendering with blackbody temperature gradients and Doppler beaming",
      "Parallelized CPU ray tracing across 2M+ photon paths via Rust and Rayon without a GPU",
      "Memory-safe numerical compute leveraging Rust's ownership model and release LTO optimizations",
    ],
    stack: [
      "Rust",
      "Rayon",
      "Computational Physics",
      "Ray Tracing",
      "Linear Algebra",
    ],
    statsFallback: {
      stars: 0,
      forks: 0,
    },
    architecture: {
      diagramType: "flow",
      flowSteps: [
        {
          title: "Photon Ray Camera Initialization",
          desc: "Generates initial photon coordinates and momentum vectors in curved spacetime.",
          tag: "INITIALIZE",
        },
        {
          title: "RK4 Geodesic Integrator",
          desc: "Numerically integrates relativistic geodesic differential equations per photon step.",
          tag: "INTEGRATE",
        },
        {
          title: "Event Horizon & Disk Collision Detection",
          desc: "Detects photon capture into event horizon or intersection with the accretion disk.",
          tag: "COLLISION",
        },
        {
          title: "Doppler Beaming & Bloom Rendering",
          desc: "Applies relativistic Doppler shift, blackbody RGB mapping, and post-process bloom.",
          tag: "SHADING",
        },
      ],
      keyDecisions: [
        "Selected Rust with Rayon over C++ to achieve multi-threaded CPU ray tracing without risking memory corruption.",
        "Applied 4th-order Runge-Kutta (RK4) numerical geodesic integration to preserve photon-sphere trajectory accuracy.",
      ],
      takeaways: [
        "Deepened intuition for systems-level memory management, data-parallel Rayon workloads, and relativistic ray tracing.",
      ],
    },
  },
  {
    id: "aws-serverless-imageflow",
    name: "AWS Serverless ImageFlow",
    repo: "https://github.com/modimihir07/aws-serverless-imageflow",
    repoName: "aws-serverless-imageflow",
    category: "DevOps & Cloud",
    badge: "AWS SERVERLESS • EVENT-DRIVEN • CDN",
    summary:
      "Event-driven serverless image processing pipeline on AWS provisioned with Terraform—uploading, transforming, and serving resized variants via CloudFront CDN as a zero-server architectural counterpart to CloudMart's EKS cluster.",
    highlights: [
      "S3 ObjectCreated event triggers invoking Python 3.12 AWS Lambda processors with SQS Dead-Letter Queue failover",
      "Dual CloudFront CDN distributions secured with Origin Access Control (OAC) for SPA hosting and processed image delivery",
      "DynamoDB metadata indexing queried through API Gateway REST proxy integration and Lambda API handlers",
      "Customer-managed AWS KMS CMK encryption across S3 upload/processed buckets and DynamoDB tables",
    ],
    stack: [
      "AWS Lambda",
      "Terraform",
      "S3 & CloudFront",
      "DynamoDB",
      "API Gateway",
      "SQS DLQ",
      "AWS KMS",
      "Python 3.12",
    ],
    statsFallback: {
      stars: 0,
      forks: 0,
    },
    architecture: {
      diagramType: "flow",
      flowSteps: [
        {
          title: "Direct S3 Upload & Event Trigger",
          desc: "Client uploads raw assets into KMS-encrypted S3; s3:ObjectCreated invokes the image processor Lambda.",
          tag: "INGEST",
        },
        {
          title: "Serverless Transform & DLQ Resilience",
          desc: "Python 3.12 Lambda resizes image variants into S3, logs metadata to DynamoDB, and routes repeated faults to SQS DLQ.",
          tag: "COMPUTE",
        },
        {
          title: "API Gateway & DynamoDB Query",
          desc: "REST API backed by Lambda queries indexed image metadata with structured CloudWatch telemetry.",
          tag: "METADATA",
        },
        {
          title: "CloudFront OAC CDN Delivery",
          desc: "Dual CloudFront distributions serve frontend assets and processed images privately via Origin Access Control.",
          tag: "EDGE CDN",
        },
      ],
      keyDecisions: [
        "Designed as an event-driven serverless architecture contrasting pay-per-execution Lambda against pre-provisioned EKS nodes in CloudMart.",
        "Separated dead-letter error handling via SQS DLQ after 2 retries to prevent silent asynchronous image processing drops.",
      ],
      takeaways: [
        "Demonstrated architectural trade-offs between Kubernetes microservices and managed event-driven AWS serverless pipelines.",
      ],
    },
  },
];

export const SKILL_MATRIX: SkillCategory[] = [
  {
    title: "Cloud & DevOps",
    badge: "INFRASTRUCTURE",
    description: "Cloud-native provisioning, container orchestration, and declarative GitOps pipelines.",
    skills: [
      { name: "AWS EKS", level: "Hands-On", tag: "K8s Cloud" },
      { name: "Kubernetes", level: "Hands-On", tag: "Orchestration" },
      { name: "Docker", level: "Core", tag: "Containers" },
      { name: "Terraform", level: "Core", tag: "IaC" },
      { name: "ArgoCD", level: "Hands-On", tag: "GitOps" },
      { name: "GitHub Actions", level: "Core", tag: "CI/CD" },
      { name: "Linux (Mint/Ubuntu/WSL)", level: "Core", tag: "Daily Driver" },
      { name: "Bash & PowerShell", level: "Hands-On", tag: "Scripting" },
      { name: "DevSecOps", level: "Hands-On", tag: "Security Gates" },
      { name: "Prometheus & Grafana", level: "Hands-On", tag: "Telemetry" },
    ],
  },
  {
    title: "AI & MLOps",
    badge: "INTELLIGENCE",
    description: "Agent orchestration, local LLM runtimes, prompt engineering, and model evaluation.",
    skills: [
      { name: "Multi-Agent Orchestration", level: "Hands-On", tag: "Autonomous Swarms" },
      { name: "Gemini API & CLI", level: "Core", tag: "Multimodal AI" },
      { name: "FastAPI", level: "Core", tag: "Inference APIs" },
      { name: "Python", level: "Core", tag: "Core Language" },
      { name: "LLM Tool Protocols", level: "Hands-On", tag: "Function Calling" },
      { name: "Model Routing & Cost Analytics", level: "Hands-On", tag: "Optimization" },
      { name: "Eval Scoring & Benchmarks", level: "Exploring", tag: "Reliability" },
      { name: "Prompt Architecture", level: "Hands-On", tag: "System Prompts" },
    ],
  },
  {
    title: "Backend, Data & Systems",
    badge: "SYSTEMS",
    description: "High-concurrency data persistence, memory-safe systems programming, and typed APIs.",
    skills: [
      { name: "Java 17", level: "Hands-On", tag: "Enterprise Backend" },
      { name: "Spring Boot 3", level: "Hands-On", tag: "Microservices" },
      { name: "MySQL 8 (Raw JDBC/Locking)", level: "Core", tag: "ACID Concurrency" },
      { name: "SQLite FTS5", level: "Core", tag: "Search / Memory" },
      { name: "Rust", level: "Exploring", tag: "Systems & Math" },
      { name: "TypeScript", level: "Core", tag: "Type Safety" },
      { name: "Next.js 15", level: "Core", tag: "Modern Web" },
      { name: "Tailwind CSS v4", level: "Hands-On", tag: "Design Systems" },
      { name: "Firebase", level: "Exploring", tag: "Sync Engine" },
    ],
  },
];

export const TIMELINE_JOURNEY: TimelineItem[] = [
  {
    id: "journey-agentic-os",
    period: "2026",
    title: "Architect & Maintainer :: Agentic OS",
    role: "Open Source Creator",
    organization: "modimihir07/agentic-os",
    description:
      "Created and open-sourced Agentic OS, a 7-layer local operating system orchestrating multi-agent LLM systems with zero subscription costs. Earned 237+ GitHub stars and 73+ forks from global developers.",
    highlights: [
      "Engineered multi-agent router connecting opencode, Hermes, and Antigravity CLI",
      "Built SQLite FTS5 persistent memory layer and APScheduler automated watchdog",
      "Created 15+ executable tool skill packs with automated evaluation benchmarks",
    ],
    tags: ["Multi-Agent AI", "FastAPI", "SQLite FTS5", "APScheduler", "Python"],
    metric: "237+ Stars • 73+ Forks",
  },
  {
    id: "journey-cloudmart",
    period: "2026",
    title: "CloudMart Enterprise DevOps & EKS GitOps",
    role: "DevOps & Cloud Architect",
    organization: "CloudMart Microservices",
    description:
      "Engineered an automated end-to-end cloud infrastructure on AWS EKS using Terraform and ArgoCD, incorporating DevSecOps security scanning and container pipelines.",
    highlights: [
      "Codified complete VPC, IAM, and EKS cluster architecture in modular Terraform",
      "Implemented continuous delivery GitOps pull reconciliation via ArgoCD",
      "Configured container scanning and DevSecOps gates in automated CI/CD",
    ],
    tags: ["AWS EKS", "Terraform", "ArgoCD", "Kubernetes", "Docker", "DevSecOps"],
    metric: "Zero-Downtime Rolling Deploys",
  },
  {
    id: "journey-concurrency",
    period: "2026",
    title: "High-Concurrency Payment & Double-Entry Ledger Engine",
    role: "Backend & Systems Engineer",
    organization: "Financial Systems Research",
    description:
      "Built a concurrent digital wallet backend from scratch without an ORM, employing raw JDBC with pessimistic locking (SELECT ... FOR UPDATE) to guarantee atomic ACID transactions.",
    highlights: [
      "Eliminated TOCTOU race conditions and deadlock cycles via deterministic lock sorting",
      "Enforced idempotency keys and immutable double-entry ledger bookkeeping",
      "Validated consistency under 100 concurrent threads without a single ledger discrepancy",
    ],
    tags: ["Java 17", "Spring Boot 3", "MySQL 8", "Raw JDBC", "ACID", "Concurrency"],
    metric: "100-Thread Stress Tested",
  },
  {
    id: "journey-solution-challenge",
    period: "2026",
    title: "AgriAssist AI / GreenGuard AI",
    role: "Applied AI Engineer",
    organization: "Google Solution Challenge",
    description:
      "Developed an AI-driven crop pathology and agronomy assistant for rural farmers with low-connectivity constraints, leveraging Gemini multimodal vision, voice interfaces, and local offline caching.",
    highlights: [
      "Built multimodal crop disease diagnosis pipeline with Gemini API and React/TypeScript",
      "Engineered offline local cache synchronization and pre-cached references for low-bandwidth environments",
      "Localized multilingual voice (Speech Recognition & TTS) and vernacular guidance across 5+ languages",
    ],
    tags: ["Gemini AI", "TypeScript", "React 19", "Firebase", "Offline Cache"],
    metric: "Solution Challenge 2026 Prototype",
  },
  {
    id: "journey-academics",
    period: "2025 -> Present",
    title: "B.Tech in Computer Engineering",
    role: "Undergraduate Student",
    organization: "Gandhinagar, Gujarat, India",
    description:
      "Focusing on operating systems, distributed architectures, database internals, and Linux systems programming. Daily Linux user applying theoretical concepts directly into shipping software.",
    highlights: [
      "Deep-dive into OS process scheduling, memory hierarchies, and concurrency",
      "Relativistic computational physics simulation implemented in Rust",
      "Active open-source contributor and technical architecture writer",
    ],
    tags: ["Computer Engineering", "Operating Systems", "Distributed Systems", "Rust"],
    metric: "Gandhinagar, Gujarat, India",
  },
];
