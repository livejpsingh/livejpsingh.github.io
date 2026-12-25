/* ==========================================================================
   Data — Strictly grounded in public GitHub repos of @livejpsingh
   ========================================================================== */

const LANG_COLORS = {
  Java: "#B54826",
  Python: "#2A485C",
  C: "#5A6572",
  TypeScript: "#3E6B89",
  Kotlin: "#7C5A3C",
  Go: "#2E746E",
  JavaScript: "#B58D3D",
  HTML: "#8C7A4B",
  PLpgSQL: "#455A64",
  PowerShell: "#5C6B7A",
  CSS: "#6E7F8D",
  CMake: "#7B6B5C",
  Shell: "#4E6E58",
  Dockerfile: "#355C7D",
  "Open Policy Agent": "#566F7B"
};

const LANGUAGE_FOOTPRINT = [
  { name: "Java", bytes: 1264309, pct: 48.0 },
  { name: "TypeScript", bytes: 435880, pct: 16.5 },
  { name: "Python", bytes: 315431, pct: 12.0 },
  { name: "C", bytes: 164520, pct: 6.2 },
  { name: "Kotlin", bytes: 140774, pct: 5.3 },
  { name: "JavaScript", bytes: 104157, pct: 4.0 },
  { name: "HTML", bytes: 76111, pct: 2.9 },
  { name: "Go", bytes: 36981, pct: 1.4 },
  { name: "Other", bytes: 97074, pct: 3.7 }
];

const FEATURED_PROJECTS = [
  {
    id: "zero-trust",
    name: "zero-trust",
    displayTitle: "ZeroTrust-AI Control Plane",
    category: "security",
    categoryLabel: "Security",
    language: "Java",
    year: "Dec 2026",
    featured: true,
    url: "https://github.com/livejpsingh/zero-trust",
    summary:
      "Locally runnable Zero Trust & Post-Quantum Cryptography (PQC) microservice control plane in Java 25 and Spring Boot 3.5 — combining Keycloak 26 OIDC, OPA Rego policies, JIT privileged access, Redis kill-switch auto-revocation, and PQC-signed audit trails.",
    stack: ["Java 25", "Spring Cloud Gateway", "OPA Rego", "Keycloak 26", "Dapr mTLS", "PQC (ML-KEM/ML-DSA)", "React 19"],
    flowTitle: "Zero Trust & PQC Enforcement Flow",
    flow: [
      { label: "React 19 Console + Keycloak", detail: "OIDC PKCE, Argon2id & JIT elevation" },
      { label: "Spring Gateway + OPA PDP", detail: "Rego authz, rate limit & Redis kill switch" },
      { label: "Dapr mTLS + ScopedValue", detail: "step-ca 24h certs & JDK 25 JEP 506" },
      { label: "Kafka, pgvector & Auto-Revoke", detail: "ML-DSA-87 audit chain, RLS & 403 spike" }
    ],
    highlights: [
      { title: "Externalized PDP & instant kill switch", body: "Spring Cloud Gateway delegates authorization to Open Policy Agent (Rego), strips spoofable identity headers, enforces sliding-window rate limits, and blocks revoked tokens via Redis (revoked:jti)." },
      { title: "Zero standing privilege & threat response", body: "identity-governance-service drives human-approved JIT elevation synced to Keycloak with auto-expiry; risk-scoring-worker auto-revokes tokens after 5x 403 denials in 10 seconds." },
      { title: "PQC provider & honest roadmap", body: "Implements NIST Category 5 crypto-agile components (ML-KEM-1024, ML-DSA-87, SLH-DSA-SHA2-256f, HKDF-SHA512) with a CycloneDX 1.6 cbom.json; Keycloak RS256-to-ML-DSA migration remains planned." },
      { title: "Tamper-evident audit & isolation", body: "Streams security events over Kafka to PostgreSQL 16 + pgvector with FORCE ROW LEVEL SECURITY, HKDF/HMAC-SHA512 + ML-DSA-87 signing, Splunk HEC export, Prometheus, Grafana, and SonarQube." }
    ],
    languages: [
      { name: "Java", pct: 74.9 },
      { name: "TypeScript", pct: 14.6 },
      { name: "PLpgSQL", pct: 3.2 },
      { name: "CSS", pct: 2.1 },
      { name: "Shell", pct: 1.5 },
      { name: "PowerShell", pct: 1.5 },
      { name: "Open Policy Agent", pct: 1.0 },
      { name: "Other", pct: 1.1 }
    ]
  },
  {
    id: "hrms-portal",
    name: "hrms-portal",
    displayTitle: "Enterprise HRMS Portal",
    category: "backend",
    categoryLabel: "Backend & Systems",
    language: "Java",
    year: "Dec 2026",
    featured: false,
    url: "https://github.com/livejpsingh/hrms-portal",
    summary:
      "Production-grade microservices HRMS platform designed for large-scale IT enterprises — built with 12 Spring Boot 4 / Java 25 services, Dapr, Spring Cloud Gateway, Angular 19, Keycloak SSO, Redis, Apache Kafka, and database-per-service PostgreSQL.",
    stack: ["Java 25", "Spring Boot 4", "Dapr", "Kafka", "Angular 19", "Keycloak SSO", "PostgreSQL"],
    flowTitle: "Microservices & Edge Architecture",
    flow: [
      { label: "Angular 19 SPA", detail: "Standalone signals, Tailwind CSS & SSO" },
      { label: "Spring Cloud Gateway", detail: "JWT/SAML relay, rate limits & ingress" },
      { label: "Dapr + 12 Services", detail: "IAM, BGV, payroll, recruitment & audit" },
      { label: "Postgres, Redis & Kafka", detail: "DB-per-service + hrms-cache-starter" }
    ],
    highlights: [
      { title: "14-module Maven platform", body: "Pairs Spring Cloud Gateway and 11 domain microservices (IAM, recruitment, BGV, onboarding, employee master, payroll, risk audit, time, notifications, cache, audit log) with shared platform and cache starters." },
      { title: "Enterprise IAM & caching", body: "Integrates Keycloak (SAML 2.0 / OAuth 2.0 / OIDC + RBAC) with a dedicated cache management service, Redis, and reusable hrms-cache-starter library." },
      { title: "Event-driven & observable", body: "Connects async workflows via Apache Kafka over Dapr Pub/Sub with OpenTelemetry, Prometheus, Grafana, Loki, Splunk, and SonarQube configs." },
      { title: "Deployment & CI/CD ready", body: "Includes Docker Compose, Kubernetes Kustomize manifests, Azure configs, and GitHub Actions CI, CD, and security-scan workflows." }
    ],
    languages: [
      { name: "Java", pct: 61.6 },
      { name: "TypeScript", pct: 33.0 },
      { name: "JavaScript", pct: 1.6 },
      { name: "HTML", pct: 1.3 },
      { name: "Other", pct: 2.5 }
    ]
  },
  {
    id: "bitestream",
    name: "BiteStream",
    displayTitle: "BiteStream",
    category: "backend",
    categoryLabel: "Backend & Systems",
    language: "Java",
    year: "Dec 2026",
    featured: false,
    url: "https://github.com/livejpsingh/BiteStream",
    summary:
      "Real-time event-driven food delivery and dispatch platform built with Spring Boot 4.1.2, Java 25 LTS, Apache Kafka (KRaft), PostgreSQL 16 (POJO + JSONB) with Flyway, and Redis 7 OTP handover security.",
    stack: ["Java 25", "Spring Boot 4.1.2", "Kafka (KRaft)", "PostgreSQL 16", "Redis 7", "Angular", "Prometheus"],
    flowTitle: "Order & Dispatch Lifecycle",
    flow: [
      { label: "Angular Web UI / REST API", detail: "Port 4200 → Nginx proxy" },
      { label: "Spring Boot Core", detail: "Writes POJO + JSONB to Postgres" },
      { label: "Kafka (food.orders.placed)", detail: "Kitchen queue & fleet fan-out" },
      { label: "Redis 7 OTP Handover", detail: "15m pickup / 30m delivery TTL" }
    ],
    highlights: [
      { title: "Async event backbone", body: "Publishes order placement events to Apache Kafka in KRaft mode so kitchen queueing and dispatch fan-out run independently." },
      { title: "Fleet dispatch & ETA", body: "Assigns orders across a 20-rider fleet by proximity and vehicle type while computing ETAs across 2–5 km distance bands." },
      { title: "Two-step OTP protocol", body: "Secures physical pickup and doorstep delivery with Redis-backed native TTL codes (15-min pickup, 30-min delivery)." },
      { title: "Unified observability", body: "Streams traffic, structured event logs, and JVM metrics to Prometheus, Grafana, and Loki." }
    ],
    languages: [
      { name: "Java", pct: 61.5 },
      { name: "HTML", pct: 20.5 },
      { name: "TypeScript", pct: 13.8 },
      { name: "Other", pct: 4.2 }
    ]
  },
  {
    id: "ai-session-vault",
    name: "ai-session-vault",
    displayTitle: "AI Session Vault",
    category: "ai",
    categoryLabel: "AI & MCP",
    language: "Java",
    year: "Nov 2026",
    featured: false,
    url: "https://github.com/livejpsingh/ai-session-vault",
    summary:
      "Always-on background conversation memory server that captures AI coding sessions across IDEs into PostgreSQL + pgvector, exposing 19 Spring AI MCP tools and knapsack token-budget context packing.",
    stack: ["Java 25", "Spring Boot 4.2", "PostgreSQL + pgvector", "Spring AI MCP", "Docker"],
    flowTitle: "Memory Capture & Recall Pipeline",
    flow: [
      { label: "IDE / Coding Agents", detail: "VS Code, IntelliJ, Antigravity, Claude" },
      { label: "Ingestion Pipeline", detail: "Persists sessions, messages & traces" },
      { label: "PostgreSQL + pgvector", detail: "Hybrid vector + full-text search" },
      { label: "19 Spring AI MCP Tools", detail: "Knapsack budget packing (70–90% savings)" }
    ],
    highlights: [
      { title: "Cross-IDE persistence", body: "Automatically stores chat sessions, tool calls, and reasoning traces durably in PostgreSQL across projects." },
      { title: "19 MCP tools exposed", body: "Provides vault search, ingestion, export, and structured memory_* endpoints to any MCP-compatible agent." },
      { title: "$0-cost memory extraction", body: "Extracts reusable engineering decisions and preferences without extra LLM calls, packing recall to exact token budgets." },
      { title: "CI/CD & JaCoCo verified", body: "Backed by GitHub Actions CI/CD workflows and automated JaCoCo test coverage verification." }
    ],
    languages: [
      { name: "Java", pct: 89.8 },
      { name: "PowerShell", pct: 5.8 },
      { name: "PLpgSQL", pct: 2.6 },
      { name: "Shell", pct: 1.8 }
    ]
  },
  {
    id: "cstored",
    name: "cstored",
    displayTitle: "cstored",
    category: "backend",
    categoryLabel: "Backend & Systems",
    language: "C",
    year: "Nov 2026",
    featured: false,
    url: "https://github.com/livejpsingh/cstored",
    summary:
      "Concurrent in-memory key-value store written in C17 with a custom slab allocator, 64-way lock striping, CRC32C append-only crash recovery, and async-signal-safe SIGUSR1 telemetry.",
    stack: ["C17", "CMake", "POSIX Threads", "CRC32C AOF", "ThreadSanitizer"],
    flowTitle: "Concurrency & Durability Core",
    flow: [
      { label: "Fixed Worker Thread Pool", detail: "Guaranteed join on shutdown" },
      { label: "Two-Tier Lock Protocol", detail: "Shared resize lock → 64-way stripes" },
      { label: "Slab Allocator", detail: "In-band 64-bit state cookies" },
      { label: "Binary AOF + SIGUSR1", detail: "24-byte frames, CRC32C recovery" }
    ],
    highlights: [
      { title: "Cache-conscious lock striping", body: "64-way striped locking with _Alignas(64) padding removes single-global-lock contention for parallel reads and writes." },
      { title: "Deadlock-free dynamic resize", body: "Two-tier hierarchical locking acquires stripes in strict ascending order during hash table resizing." },
      { title: "Race-free memory safety", body: "ThreadSanitizer-verified with deep-copy-on-read semantics and 64-bit in-band state cookies in the slab allocator." },
      { title: "Crash recovery & introspection", body: "24-byte framed AOF with Castagnoli CRC32C checksums auto-truncates partial writes; SIGUSR1 dumps live telemetry safely." }
    ],
    languages: [
      { name: "C", pct: 95.8 },
      { name: "CMake", pct: 4.2 }
    ]
  },
  {
    id: "vulnmind-ai",
    name: "vulnMind-Ai",
    displayTitle: "VulnMind AI",
    category: "security",
    categoryLabel: "Security",
    language: "Python",
    year: "Nov 2026",
    featured: false,
    url: "https://github.com/livejpsingh/vulnMind-Ai",
    summary:
      "AI-powered application security platform (AI-SAST + SCA) pairing Semgrep, CodeQL, Joern, Trivy, OSV-Scanner, and Gitleaks adapters with evidence-first, deterministic risk scoring.",
    stack: ["Python", "TypeScript", "Semgrep", "CodeQL", "Trivy", "Gitleaks", "LangGraph"],
    flowTitle: "Evidence-First Audit Pipeline",
    flow: [
      { label: "Repo Intake (Isolated)", detail: "GitHub, GitLab, local Git, or ZIP" },
      { label: "ScannerAdapter Plugins", detail: "Semgrep, CodeQL, Joern, Trivy, OSV" },
      { label: "Deterministic Scoring", detail: "Severity separated from confidence" },
      { label: "Redacted Reasoning", detail: "Secrets masked before LLM context" }
    ],
    highlights: [
      { title: "Plugin-first scanner architecture", body: "Every static analyzer implements a replaceable ScannerAdapter interface so mature tools provide verifiable ground truth." },
      { title: "Evidence-first AI auditing", body: "Findings require exact file paths, line numbers, and code snippets; LLMs never invent severity scores." },
      { title: "Strict untrusted-repo isolation", body: "Build scripts stay disabled by default, secrets are redacted before context assembly, and patches require human approval." },
      { title: "Six-question security model", body: "Systematically maps stack, attack surface, taint paths, combined exploit chains, verification, and remediation." }
    ],
    languages: [
      { name: "Python", pct: 94.8 },
      { name: "TypeScript", pct: 4.7 },
      { name: "Other", pct: 0.5 }
    ]
  },
  {
    id: "security-agent",
    name: "security-agent",
    displayTitle: "SentinelTrace",
    category: "security",
    categoryLabel: "Security",
    language: "TypeScript",
    year: "Nov 2026",
    featured: false,
    url: "https://github.com/livejpsingh/security-agent",
    summary:
      "Zero-dependency Node.js/TypeScript defensive artifact and binary triage co-worker performing read-only static inspection of PE, ELF, Mach-O binaries, archives, and manifests with MCP support.",
    stack: ["TypeScript", "Node.js", "MCP (stdio JSON-RPC)", "Static Triage", "Docker"],
    flowTitle: "Static Triage Architecture",
    flow: [
      { label: "CLI / MCP Client / /chat UI", detail: "stdio JSON-RPC or local daemon" },
      { label: "Triage Runner", detail: "Read-only local static inspection" },
      { label: "Modular Analyzers", detail: "Binary, strings, manifest, capabilities" },
      { label: ".sentinel-trace/ Case Store", detail: "Baselines, IOC diffs & audit log" }
    ],
    highlights: [
      { title: "Zero runtime dependencies", body: "Built for Node.js v22.18+/v24+ to statically inspect PE, ELF, Mach-O binaries, scripts, and manifests safely." },
      { title: "Persistent investigation memory", body: "Stores baselines, version-over-version capability and IOC diffs, analyst notes, and an append-only audit log." },
      { title: "Autonomous co-worker mode", body: "Supports a local /chat web UI, Slack Events endpoint, scheduled watchlists, and Docker deployment." },
      { title: "Defensive read-only scope", body: "Never executes untrusted payloads or performs network scanning; reports explicit analysis limitations alongside findings." }
    ],
    languages: [
      { name: "TypeScript", pct: 99.6 },
      { name: "Dockerfile", pct: 0.4 }
    ]
  },
  {
    id: "jp-coding-agent",
    name: "jp-coding-agent",
    displayTitle: "jp-coding-agent",
    category: "ai",
    categoryLabel: "AI & MCP",
    language: "Python",
    year: "Nov 2026",
    featured: false,
    url: "https://github.com/livejpsingh/jp-coding-agent",
    summary:
      "Pure-Python stateful multi-agent orchestration engine driving inception-to-release software delivery with least-privilege RBAC, OWASP LLM Top 10 checks (SARIF 2.1.0), and human approval gates.",
    stack: ["Python", "FastAPI", "JSON-RPC / MCP", "SARIF 2.1.0", "OWASP ASVS 5.0"],
    flowTitle: "Inception-to-Release State Machine",
    flow: [
      { label: "Inception & Planning", detail: "Redacted checkpoint after each phase" },
      { label: "Role-Scoped Execution", detail: "ROLE_TOOL_MATRIX least privilege" },
      { label: "AST + OWASP Security Review", detail: "Top 10 & LLM01–LLM10 → SARIF" },
      { label: "Human Gate & Safe Commit", detail: "Stages only feature-changed files" }
    ],
    highlights: [
      { title: "Budget & retry guardrails", body: "Bounds total graph iterations, task retries, tokens, and execution time, escalating cleanly with structured EscalationReports." },
      { title: "OWASP Top 10 + LLM Top 10", body: "Scans Python AST risks and LLM01–LLM10 controls, emitting standard SARIF 2.1.0 security reports." },
      { title: "Protected Git release gate", body: "Requires explicit feature_id confirmation and commits only feature-changed files without ever pushing automatically." },
      { title: "Composable skills", body: "Separates 9 modular SKILL.md definitions from the orchestration core and exposes workspace MCP tools." }
    ],
    languages: [{ name: "Python", pct: 100 }]
  },
  {
    id: "sentinel-gateway",
    name: "sentinel-gateway",
    displayTitle: "SENTINEL Gateway",
    category: "backend",
    categoryLabel: "Backend & Systems",
    language: "Go",
    year: "Nov 2026",
    featured: false,
    url: "https://github.com/livejpsingh/sentinel-gateway",
    summary:
      "Standard-library Go reverse proxy API gateway implementing JWT authentication, per-client rate limiting, independent upstream circuit breakers, bounded body sizes, graceful shutdown, and Prometheus metrics.",
    stack: ["Go", "net/http", "JWT", "Rate Limiting", "Circuit Breaker", "Prometheus", "Docker"],
    flowTitle: "Request Middleware Pipeline",
    flow: [
      { label: "Request ID → JSON Log → Recover", detail: "Structured outer middleware" },
      { label: "Metrics → Timeout → Breaker", detail: "Per-upstream fault isolation" },
      { label: "JWT → Rate Limit → Body Cap", detail: "Bounded per-client protection" },
      { label: "ReverseProxy Upstreams", detail: "users-service | payments-service" }
    ],
    highlights: [
      { title: "Pure Go standard library", body: "Built directly on net/http and httputil.ReverseProxy with explicit route deadlines and upstream connection caps." },
      { title: "Honest operational scope", body: "Documents per-process state tradeoffs, ADRs, security boundaries, and benchmark methodology without fabricated numbers." },
      { title: "Observability built in", body: "Exposes fixed-label Prometheus metrics alongside /healthz and /readyz operational endpoints." }
    ],
    languages: [
      { name: "Go", pct: 95.8 },
      { name: "JavaScript", pct: 1.9 },
      { name: "Dockerfile", pct: 1.2 },
      { name: "Other", pct: 1.1 }
    ]
  },
  {
    id: "aegislake",
    name: "AegisLake",
    displayTitle: "AegisLake",
    category: "data-mobile",
    categoryLabel: "Data & Mobile",
    language: "Python",
    year: "Nov 2026",
    featured: false,
    url: "https://github.com/livejpsingh/AegisLake",
    summary:
      "Local FinTech risk control and user behavior analysis engine emulating a cloud lakehouse with Parquet, DuckDB, SHA-256 PII masking, behavioral velocity features, and an MLflow model registry.",
    stack: ["Python", "DuckDB", "Parquet", "MLflow", "Risk Modeling", "GitHub Actions"],
    flowTitle: "Medallion Risk Pipeline",
    flow: [
      { label: "Bronze — Parquet Sink", detail: "Immutable raw transaction ingest" },
      { label: "Silver — Governed MiniLake", detail: "Deduplication & SHA-256 PII mask" },
      { label: "Gold — Feature Store", detail: "1h / 24h / 7d velocity features" },
      { label: "MLflow & Risk Cockpit", detail: "ROC-AUC, KS, PSI & decile policy" }
    ],
    highlights: [
      { title: "Privacy-aware Silver layer", body: "Applies deduplication and SHA-256 PII masking before feeding downstream analytical tables." },
      { title: "Behavioral feature engineering", body: "Builds 1h, 24h, and 7d transaction velocity and device-hopping features inside DuckDB." },
      { title: "Model governance lifecycle", body: "Tracks Candidate → Staging → Production transitions in MLflow with statistical KS and PSI drift metrics." }
    ],
    languages: [{ name: "Python", pct: 100 }]
  },
  {
    id: "pharma-lakehouse-medallion",
    name: "pharma-lakehouse-medallion",
    displayTitle: "Pharma Lakehouse Medallion",
    category: "data-mobile",
    categoryLabel: "Data & Mobile",
    language: "Python",
    year: "Nov 2026",
    featured: false,
    url: "https://github.com/livejpsingh/pharma-lakehouse-medallion",
    summary:
      "Reproducible local Data Lakehouse implementing Bronze → Silver → Gold Medallion architecture with PySpark 3.5, Delta Lake 3.2, DuckDB, MiniLake Unity Catalog emulation, Power BI exports, and an HTML dashboard.",
    stack: ["Python", "PySpark 3.5", "Delta Lake 3.2", "DuckDB", "MiniLake", "Power BI"],
    flowTitle: "Dual-Engine Medallion Flow",
    flow: [
      { label: "PySpark 3.5 Bronze Ingest", detail: "Raw CSV → ACID Delta Lake" },
      { label: "MiniLake Unity Catalog", detail: "Registers EXTERNAL DELTA tables" },
      { label: "DuckDB Silver & Gold SQL", detail: "DQ audit, drug & rep analytics" },
      { label: "HTML Dashboard & CSV Export", detail: "Direct Power BI Desktop load" }
    ],
    highlights: [
      { title: "Hybrid PySpark + DuckDB pattern", body: "Combines PySpark for ACID Delta ingestion with fast DuckDB SQL transforms for validation and analytical aggregations." },
      { title: "Unity Catalog emulation", body: "Registers external Delta tables inside MiniLake under governed pharmacy.bronze/silver/gold schemas." },
      { title: "BI-ready consumption", body: "Outputs clean CSV exports for Power BI Desktop alongside an embedded interactive HTML dashboard." }
    ],
    languages: [
      { name: "Python", pct: 56.2 },
      { name: "HTML", pct: 43.0 },
      { name: "Dockerfile", pct: 0.8 }
    ]
  },
  {
    id: "vastra-compose-ecommerce",
    name: "vastra-compose-ecommerce",
    displayTitle: "Vastra Android",
    category: "data-mobile",
    categoryLabel: "Data & Mobile",
    language: "Kotlin",
    year: "Nov 2026",
    featured: false,
    url: "https://github.com/livejpsingh/vastra-compose-ecommerce",
    summary:
      "Production-grade fashion e-commerce Android app in Kotlin and Jetpack Compose (Material 3) with reactive StateFlow UDF, two-tier offline DataStore caching, Coil image caching, and R8 release hardening.",
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Retrofit 2", "DataStore", "Coil", "R8"],
    flowTitle: "Offline-First Mobile Architecture",
    flow: [
      { label: "Material 3 Compose UI", detail: "Edge-to-edge StateFlow UDF" },
      { label: "Manual AppContainer DI", detail: "Zero reflection overhead" },
      { label: "Two-Tier Cache", detail: "In-memory + DataStore JSON fallback" },
      { label: "Retrofit 2 + OkHttp", detail: "20s timeouts, retries & R8 rules" }
    ],
    highlights: [
      { title: "Offline-first resilience", body: "Falls back gracefully from Retrofit network calls to persistent DataStore JSON cache during connectivity failures." },
      { title: "Security & privacy hardened", body: "Enables R8 shrinking/minification, disables cleartext HTTP traffic, and configures backup exclusions for PII/order state." },
      { title: "Single-flight checkout safety", body: "Guards order submission against double taps and validates Indian phone numbers and 6-digit PIN codes with unit tests." }
    ],
    languages: [{ name: "Kotlin", pct: 100 }]
  }
];

const PUBLIC_REPOS = [
  { name: "zero-trust", desc: "ZeroTrust-AI control plane — Java 25, Spring Cloud Gateway, Keycloak 26 OIDC, OPA Rego, JIT governance, Redis kill switch, PQC & audit.", lang: "Java", fork: false, pinned: true, pushed: "2026-12-25", url: "https://github.com/livejpsingh/zero-trust" },
  { name: "BiteStream", desc: "Event-driven food delivery & dispatch backend (Java 25, Spring Boot 4.1.2, Kafka KRaft, Postgres 16, Redis 7).", lang: "Java", fork: false, pushed: "2026-12-24", url: "https://github.com/livejpsingh/BiteStream" },
  { name: "hrms-portal", desc: "Enterprise HRMS portal — 12 Spring Boot 4 / Java 25 microservices, Dapr, Angular 19, Keycloak SSO, Kafka, Redis & Postgres.", lang: "Java", fork: false, pushed: "2026-12-15", url: "https://github.com/livejpsingh/hrms-portal" },
  { name: "security-agent", desc: "SentinelTrace — zero-dependency Node.js/TS defensive static binary triage co-worker & MCP server.", lang: "TypeScript", fork: false, pushed: "2026-11-28", url: "https://github.com/livejpsingh/security-agent" },
  { name: "vulnMind-Ai", desc: "VulnMind AI — AI-SAST + SCA platform orchestrating Semgrep, CodeQL, Joern, Trivy & Gitleaks.", lang: "Python", fork: false, pushed: "2026-11-28", url: "https://github.com/livejpsingh/vulnMind-Ai" },
  { name: "jp-coding-agent", desc: "Stateful multi-agent inception-to-release orchestration engine with SARIF 2.1.0 & OWASP LLM Top 10 checks.", lang: "Python", fork: false, pushed: "2026-11-28", url: "https://github.com/livejpsingh/jp-coding-agent" },
  { name: "ai-session-vault", desc: "Always-on AI chat session persistence & memory server (PostgreSQL + pgvector, 19 Spring AI MCP tools).", lang: "Java", fork: false, pushed: "2026-11-28", url: "https://github.com/livejpsingh/ai-session-vault" },
  { name: "cstored", desc: "Concurrent C17 in-memory KV store with slab allocator, 64-way lock striping & CRC32C AOF recovery.", lang: "C", fork: false, pushed: "2026-11-26", url: "https://github.com/livejpsingh/cstored" },
  { name: "sentinel-gateway", desc: "Go standard-library reverse proxy API gateway with JWT, rate limiting, circuit breakers & Prometheus.", lang: "Go", fork: false, pushed: "2026-11-24", url: "https://github.com/livejpsingh/sentinel-gateway" },
  { name: "vastra-compose-ecommerce", desc: "Vastra — Kotlin Jetpack Compose (Material 3) offline-first fashion e-commerce Android app.", lang: "Kotlin", fork: false, pushed: "2026-11-24", url: "https://github.com/livejpsingh/vastra-compose-ecommerce" },
  { name: "AegisLake", desc: "Financial risk control & behavioral feature store lakehouse using DuckDB, Parquet & MLflow.", lang: "Python", fork: false, pushed: "2026-11-24", url: "https://github.com/livejpsingh/AegisLake" },
  { name: "pharma-lakehouse-medallion", desc: "Local Medallion data lakehouse with PySpark 3.5, Delta Lake 3.2, DuckDB & MiniLake Unity Catalog.", lang: "Python", fork: false, pushed: "2026-11-24", url: "https://github.com/livejpsingh/pharma-lakehouse-medallion" },
  { name: "leetcode_problem", desc: "Java data structures and algorithms problem solutions.", lang: "Java", fork: false, pushed: "2026-11-23", url: "https://github.com/livejpsingh/leetcode_problem" },
  { name: "github-mcp-server", desc: "GitHub's official MCP Server (fork).", lang: "Go", fork: true, pushed: "2026-11-21", url: "https://github.com/livejpsingh/github-mcp-server" },
  { name: "sso-keycloak", desc: "Single sign-on integration prototype using Keycloak and Java.", lang: "Java", fork: false, pushed: "2026-06-05", url: "https://github.com/livejpsingh/sso-keycloak" },
  { name: "marketplace-poc", desc: "B2B portal backend proof of concept.", lang: "—", fork: false, pushed: "2026-05-03", url: "https://github.com/livejpsingh/marketplace-poc" },
  { name: "marketplace-poc-ui", desc: "B2B portal UI proof of concept.", lang: "—", fork: false, pushed: "2026-05-03", url: "https://github.com/livejpsingh/marketplace-poc-ui" },
  { name: "spring-ai-social-agent", desc: "Spring AI social agent full-stack service (Java, JS, Docker).", lang: "Java", fork: false, pushed: "2026-03-28", url: "https://github.com/livejpsingh/spring-ai-social-agent" },
  { name: "pharma-management-backend", desc: "PharmaTrack — Pharma Management System backend with Spring Boot, Spring Security & PostgreSQL.", lang: "Java", fork: false, pushed: "2026-01-09", url: "https://github.com/livejpsingh/pharma-management-backend" },
  { name: "chbot", desc: "Java chatbot project.", lang: "Java", fork: false, pushed: "2024-11-10", url: "https://github.com/livejpsingh/chbot" },
  { name: "MicroserviceProject-1", desc: "Java microservice architecture practice project.", lang: "Java", fork: false, pushed: "2024-04-10", url: "https://github.com/livejpsingh/MicroserviceProject-1" },
  { name: "testGoRepo", desc: "Go language sandbox repository.", lang: "Go", fork: false, pushed: "2024-04-10", url: "https://github.com/livejpsingh/testGoRepo" },
  { name: "testRepo", desc: "Python language sandbox repository.", lang: "Python", fork: false, pushed: "2024-04-02", url: "https://github.com/livejpsingh/testRepo" },
  { name: "rabbitmq-example", desc: "Spring Boot RabbitMQ messaging example.", lang: "Java", fork: false, pushed: "2023-12-05", url: "https://github.com/livejpsingh/rabbitmq-example" },
  { name: "email-frontend-Angualr_API", desc: "Angular GUI for the Send Email API.", lang: "TypeScript", fork: false, pushed: "2023-12-01", url: "https://github.com/livejpsingh/email-frontend-Angualr_API" },
  { name: "emailAPI-backend-springboot", desc: "Send Email REST API built with Spring Boot and Java Mail API.", lang: "Java", fork: false, pushed: "2023-12-01", url: "https://github.com/livejpsingh/emailAPI-backend-springboot" }
];

/* ==========================================================================
   Helpers
   ========================================================================== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function getLangColor(lang) {
  return LANG_COLORS[lang] || "#7E8792";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatDateShort(isoDate) {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return dt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}

let toastTimer = null;
function showToast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 2600);
}

/* ==========================================================================
   Theme Management
   ========================================================================== */
function initTheme() {
  const stored = localStorage.getItem("jp-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const initial = stored || (prefersDark ? "dark" : "light");
  if (initial === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  $("#theme-toggle").addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    if (next === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }
    localStorage.setItem("jp-theme", next);
  });
}

/* ==========================================================================
   Mobile Menu
   ========================================================================== */
function initMobileMenu() {
  const btn = $("#mobile-menu-toggle");
  const nav = $("#mobile-nav");
  if (!btn || !nav) return;

  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
    nav.hidden = expanded;
  });

  $$(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      btn.setAttribute("aria-expanded", "false");
      nav.hidden = true;
    });
  });
}

/* ==========================================================================
   Render Projects + Filter Counts
   ========================================================================== */
let activeFilter = "all";

function updateFilterCounts() {
  const counts = { all: FEATURED_PROJECTS.length, backend: 0, ai: 0, security: 0, "data-mobile": 0 };
  FEATURED_PROJECTS.forEach((p) => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  Object.entries(counts).forEach(([key, value]) => {
    const el = $(`#count-${key}`);
    if (el) el.textContent = String(value);
  });
}

function renderProjects(filter = "all") {
  activeFilter = filter;
  const grid = $("#projects-grid");
  const list = filter === "all"
    ? FEATURED_PROJECTS
    : FEATURED_PROJECTS.filter((p) => p.category === filter);

  grid.innerHTML = list
    .map((p) => {
      const isFeaturedLayout = filter === "all" && p.featured;
      const langDot = `<span class="lang-dot" style="background:${getLangColor(p.language)}"></span>`;
      const chips = p.stack.slice(0, isFeaturedLayout ? 7 : 5)
        .map((s) => `<li class="stack-chip">${escapeHtml(s)}</li>`)
        .join("");

      const miniDiagram = isFeaturedLayout
        ? `
          <div class="featured-diagram" aria-label="High-level flow for ${escapeHtml(p.displayTitle)}">
            <p class="featured-diagram-label">${escapeHtml(p.flowTitle)}</p>
            <div class="mini-flow">
              ${p.flow.map((step, i) => `
                <div class="mini-flow-step">
                  <span class="mini-flow-idx">0${i + 1}</span>
                  <span>${escapeHtml(step.label)}</span>
                </div>
              `).join("")}
            </div>
          </div>
        `
        : "";

      return `
        <article class="project-card${isFeaturedLayout ? " featured" : ""}" id="card-${p.id}">
          <div class="project-content">
            <div class="project-top">
              <span class="project-meta">
                ${langDot}
                <span>${escapeHtml(p.language)}</span>
                <span aria-hidden="true">&middot;</span>
                <span>${escapeHtml(p.year)}</span>
              </span>
              <span class="project-tag">${escapeHtml(p.categoryLabel)}</span>
            </div>

            <h3 class="project-title">${escapeHtml(p.displayTitle)}</h3>
            <p class="project-summary">${escapeHtml(p.summary)}</p>
            <ul class="project-stack">${chips}</ul>

            <div class="project-actions">
              <button type="button" class="card-inspect-btn" data-project-id="${p.id}" id="inspect-${p.id}">
                Inspect architecture
                <span aria-hidden="true">→</span>
              </button>
              <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="card-repo-link">
                ${escapeHtml(p.name)} ↗
              </a>
            </div>
          </div>
          ${miniDiagram}
        </article>
      `;
    })
    .join("");

  $$(".card-inspect-btn").forEach((btn) => {
    btn.addEventListener("click", () => openDrawer(btn.dataset.projectId));
  });

  $$(".filter-btn").forEach((btn) => {
    const isActive = btn.dataset.filter === filter;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });
}

function initFilters() {
  updateFilterCounts();
  renderProjects("all");

  $$(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => renderProjects(btn.dataset.filter));
  });

  $$(".pillar-item").forEach((pillar) => {
    pillar.addEventListener("click", () => {
      renderProjects(pillar.dataset.filter);
      const workSection = $("#work");
      if (workSection) {
        workSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

/* ==========================================================================
   Case Study Slide-Over Drawer
   ========================================================================== */
let lastFocusedElement = null;

function openDrawer(projectId) {
  const project = FEATURED_PROJECTS.find((p) => p.id === projectId);
  if (!project) return;

  lastFocusedElement = document.activeElement;
  $("#drawer-category").textContent = `${project.categoryLabel.toUpperCase()} · ${project.year.toUpperCase()}`;

  const flowHtml = project.flow
    .map(
      (step, idx) => `
        ${idx > 0 ? '<div class="drawer-flow-arrow" aria-hidden="true"></div>' : ""}
        <div class="drawer-flow-node">
          <strong>${escapeHtml(step.label)}</strong>
          <span>${escapeHtml(step.detail)}</span>
        </div>
      `
    )
    .join("");

  const highlightsHtml = project.highlights
    .map((h) => `<li><strong>${escapeHtml(h.title)}:</strong> ${escapeHtml(h.body)}</li>`)
    .join("");

  const langBarHtml = project.languages
    .map(
      (l) =>
        `<span style="width:${l.pct}%;background:${getLangColor(l.name)}" title="${escapeHtml(l.name)} ${l.pct}%"></span>`
    )
    .join("");

  const langLegendHtml = project.languages
    .map(
      (l) =>
        `<span class="repo-lang-inner"><span class="lang-dot" style="background:${getLangColor(l.name)}"></span>${escapeHtml(l.name)} ${l.pct}%</span>`
    )
    .join("");

  $("#drawer-body").innerHTML = `
    <h2 class="drawer-title" id="drawer-title">${escapeHtml(project.displayTitle)}</h2>
    <p class="drawer-subtitle">${escapeHtml(project.summary)}</p>

    <div class="drawer-meta-bar">
      ${project.stack.map((s) => `<span class="stack-chip">${escapeHtml(s)}</span>`).join("")}
    </div>

    <div class="drawer-section">
      <h3>${escapeHtml(project.flowTitle)}</h3>
      <div class="drawer-flow">${flowHtml}</div>
    </div>

    <div class="drawer-section">
      <h3>Engineering Highlights</h3>
      <ul class="drawer-highlights">${highlightsHtml}</ul>
    </div>

    <div class="drawer-section">
      <h3>Repository Language Breakdown</h3>
      <div class="drawer-lang-bar">${langBarHtml}</div>
      <div class="drawer-lang-legend">${langLegendHtml}</div>
    </div>

    <div class="drawer-footer-actions">
      <a href="${project.url}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
        Open repository on GitHub ↗
      </a>
      <button type="button" class="btn btn-secondary" id="drawer-copy-repo" data-url="${project.url}">
        Copy repo URL
      </button>
    </div>
  `;

  $("#drawer-copy-repo").addEventListener("click", (e) => {
    copyText(e.currentTarget.dataset.url, "Repository URL copied");
  });

  $("#drawer-backdrop").hidden = false;
  $("#case-drawer").hidden = false;
  document.body.style.overflow = "hidden";
  $("#drawer-close").focus();
}

function closeDrawer() {
  if ($("#case-drawer").hidden) return;
  $("#case-drawer").hidden = true;
  $("#drawer-backdrop").hidden = true;
  document.body.style.overflow = "";
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function initDrawer() {
  $("#drawer-close").addEventListener("click", closeDrawer);
  $("#drawer-backdrop").addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });
}

/* ==========================================================================
   Language Footprint
   ========================================================================== */
function renderLanguageFootprint() {
  const bar = $("#language-bar");
  const list = $("#language-list");

  bar.innerHTML = LANGUAGE_FOOTPRINT.map(
    (l) =>
      `<span class="footprint-segment" style="width:${l.pct}%;background:${getLangColor(l.name)}" title="${escapeHtml(l.name)}: ${l.pct}% (${(l.bytes / 1024).toFixed(1)} KB)"></span>`
  ).join("");

  list.innerHTML = LANGUAGE_FOOTPRINT.map(
    (l) => `
      <li class="language-row">
        <span class="language-name">
          <span class="lang-dot" style="background:${getLangColor(l.name)}"></span>
          ${escapeHtml(l.name)}
        </span>
        <span class="language-pct">${l.pct.toFixed(1)}%</span>
      </li>
    `
  ).join("");
}

/* ==========================================================================
   Public Repository Archive Table
   ========================================================================== */
function renderArchive() {
  const query = ($("#archive-search").value || "").trim().toLowerCase();
  const sortMode = $("#archive-sort").value || "recent";

  let rows = PUBLIC_REPOS.filter((r) => {
    if (!query) return true;
    return (
      r.name.toLowerCase().includes(query) ||
      r.desc.toLowerCase().includes(query) ||
      r.lang.toLowerCase().includes(query)
    );
  });

  rows = rows.slice().sort((a, b) => {
    if (sortMode === "name") return a.name.localeCompare(b.name);
    if (sortMode === "language") return a.lang.localeCompare(b.lang) || a.name.localeCompare(b.name);
    if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
    return b.pushed.localeCompare(a.pushed);
  });

  const tbody = $("#archive-tbody");
  const empty = $("#archive-empty");

  if (!rows.length) {
    tbody.innerHTML = "";
    empty.hidden = false;
    return;
  }

  empty.hidden = true;
  tbody.innerHTML = rows
    .map(
      (r) => `
        <tr>
          <td>
            <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="repo-link">
              ${escapeHtml(r.name)} ↗
            </a>
          </td>
          <td class="repo-desc-cell">${escapeHtml(r.desc)}</td>
          <td class="repo-lang-cell">
            <span class="repo-lang-inner">
              ${r.lang !== "—" ? `<span class="lang-dot" style="background:${getLangColor(r.lang)}"></span>` : ""}
              ${escapeHtml(r.lang)}
            </span>
          </td>
          <td>
            <span class="type-pill-group">
              ${r.pinned ? '<span class="type-pill type-pill-pinned">Top</span>' : ""}
              <span class="type-pill">${r.fork ? "Fork" : "Original"}</span>
            </span>
          </td>
          <td class="num">${formatDateShort(r.pushed)}</td>
        </tr>
      `
    )
    .join("");
}

function initArchive() {
  renderArchive();
  $("#archive-search").addEventListener("input", renderArchive);
  $("#archive-sort").addEventListener("change", renderArchive);
}

/* ==========================================================================
   Active Section Scroll Spy & Copy Helper
   ========================================================================== */
function initScrollSpy() {
  const navLinks = $$("a.nav-link");
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id && id.startsWith("#") ? $(id) : null;
    })
    .filter(Boolean);

  if (!("IntersectionObserver" in window) || !sections.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      if (window.scrollY < 260) {
        navLinks.forEach((l) => l.classList.remove("active"));
        return;
      }
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const targetHref = `#${entry.target.id}`;
        navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === targetHref));
      });
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));

  window.addEventListener(
    "scroll",
    () => {
      if (window.scrollY < 260) {
        navLinks.forEach((l) => l.classList.remove("active"));
      }
    },
    { passive: true }
  );
}

function copyText(text, successMsg) {
  if (window.JPSite && window.JPSite.copyText) {
    window.JPSite.copyText(text, successMsg);
    return;
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => showToast(successMsg),
      () => fallbackCopy(text, successMsg)
    );
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const input = document.createElement("textarea");
  input.value = text;
  input.style.position = "fixed";
  input.style.opacity = "0";
  document.body.appendChild(input);
  input.select();
  try {
    document.execCommand("copy");
    showToast(successMsg);
  } catch {
    showToast("Copy unavailable — use link directly");
  }
  document.body.removeChild(input);
}

/* ==========================================================================
   Boot
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  if (!window.JPSite) {
    initTheme();
    initMobileMenu();
  }
  initFilters();
  initDrawer();
  renderLanguageFootprint();
  initArchive();
  initScrollSpy();

  const heroInspectBtn = $("#hero-inspect-top");
  if (heroInspectBtn) {
    heroInspectBtn.addEventListener("click", () => openDrawer(heroInspectBtn.dataset.projectId));
  }

  $("#copy-email-btn").addEventListener("click", () => {
    copyText("livejpsingh@gmail.com", "Copied livejpsingh@gmail.com");
  });
});
