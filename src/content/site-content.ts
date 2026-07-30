import type {
  ArchitectureItem,
  Article,
  ExperienceItem,
  ExpertiseItem,
  GitHubStats,
  OpenSourceProject,
  Product,
  Service,
  Testimonial,
} from "@/types/content";
import { siteConfig } from "@/config/site";

/**
 * Config-driven content — update this file to refresh site copy.
 * Icons map to Lucide icon names used in section components.
 */

export const heroContent = {
  headline:
    "Engineering Scalable SaaS Platforms & Production-Ready Microservices",
  subheading:
    "14+ years of software engineering as a Solution Architect, Technical Lead, Open Source Maintainer, and Founder of CyberInfoware — building systems that scale with the business.",
  primaryCtas: [
    {
      label: "Explore GitHub",
      href: siteConfig.github,
      external: true,
    },
    {
      label: "Visit CyberInfoware",
      href: siteConfig.company.url,
      external: true,
    },
  ],
  secondaryCta: {
    label: "View Open Source Projects",
    href: "#open-source",
    external: false,
  },
} as const;

export const aboutContent = {
  title: "About",
  eyebrow: "Engineering leadership",
  lead: "I design and ship software that turns complex business problems into reliable, scalable platforms.",
  story: [
    "Jaswant Singh Jatav is an engineering leader and solution architect with over 14 years of experience building enterprise software, multi-tenant SaaS platforms, and cloud-native microservices.",
    "As founder of CyberInfoware, he focuses on production-ready starter kits, enterprise SaaS platforms, and consulting that helps teams ship faster without sacrificing architecture quality.",
    "His work spans backend engineering, distributed systems, AI integration, and technical leadership — mentoring teams and establishing patterns that hold up under real production load.",
  ],
  focusAreas: [
    "Enterprise Software",
    "SaaS Platforms",
    "Multi-Tenant Architecture",
    "Microservices",
    "Cloud Native Systems",
    "Distributed Systems",
    "AI Integration",
    "Backend Engineering",
    "Technical Leadership",
  ],
} as const;

export const experience: ExperienceItem[] = [
  {
    id: "cyberinfoware",
    role: "Founder & Principal Architect",
    company: "CyberInfoware",
    period: "Present",
    summary:
      "Building premium SaaS platforms, microservice starter kits, and consulting practices for teams that need production-grade foundations.",
    highlights: [
      "Product strategy for commercial SaaS and starter kits",
      "Solution architecture for multi-tenant and cloud-native systems",
      "Open-source community edition and enterprise product lines",
    ],
  },
  {
    id: "engineering-lead",
    role: "Engineering Leader & Solution Architect",
    company: "Enterprise & Product Organizations",
    period: "2012 — Present",
    summary:
      "Led architecture and delivery for scalable backend platforms, guiding teams through design reviews, cloud adoption, and system modernization.",
    highlights: [
      "Technical leadership across microservices and API platforms",
      "Mentoring engineers on system design and backend practices",
      "Cloud platforms, DevOps alignment, and performance optimization",
    ],
  },
  {
    id: "backend-specialist",
    role: "Senior Backend & Platform Engineer",
    company: "Product Engineering",
    period: "Earlier career",
    summary:
      "Deep focus on Node.js/NestJS backends, data stores, messaging, and the operational concerns that make services reliable in production.",
    highlights: [
      "API design, authentication, and multi-tenant data isolation",
      "Event-driven patterns with Redis, RabbitMQ, and databases",
      "Enterprise application development and integrations",
    ],
  },
];

export const expertise: ExpertiseItem[] = [
  {
    id: "microservices",
    title: "Microservices",
    description:
      "Decompose domains into independently deployable services with clear boundaries and contracts.",
    icon: "Boxes",
  },
  {
    id: "saas",
    title: "SaaS Platforms",
    description:
      "End-to-end SaaS foundations — billing-ready tenancy, auth, and operational tooling.",
    icon: "Cloud",
  },
  {
    id: "multi-tenant",
    title: "Multi-Tenant Architecture",
    description:
      "Isolation models, shared infrastructure, and tenancy patterns that scale safely.",
    icon: "Layers",
  },
  {
    id: "nestjs",
    title: "NestJS",
    description:
      "Modular NestJS backends with testing, observability, and production conventions.",
    icon: "Server",
  },
  {
    id: "nodejs",
    title: "Node.js",
    description:
      "High-throughput Node services with careful async design and resource control.",
    icon: "Cpu",
  },
  {
    id: "typescript",
    title: "TypeScript",
    description:
      "Strict typing across APIs and UIs for safer refactors and clearer contracts.",
    icon: "FileCode2",
  },
  {
    id: "react",
    title: "React",
    description:
      "Component-driven UIs with accessibility, performance, and maintainable state.",
    icon: "Component",
  },
  {
    id: "nextjs",
    title: "Next.js",
    description:
      "App Router sites and apps optimized for static delivery and Core Web Vitals.",
    icon: "Globe",
  },
  {
    id: "kubernetes",
    title: "Kubernetes",
    description:
      "Container orchestration, rolling deploys, and service topology for cloud workloads.",
    icon: "Ship",
  },
  {
    id: "docker",
    title: "Docker",
    description:
      "Reproducible images and local-to-prod parity for services and workers.",
    icon: "Container",
  },
  {
    id: "rabbitmq",
    title: "RabbitMQ",
    description:
      "Reliable messaging for async workflows, retries, and decoupled consumers.",
    icon: "Workflow",
  },
  {
    id: "redis",
    title: "Redis",
    description:
      "Caching, sessions, rate limits, and ephemeral coordination at low latency.",
    icon: "Zap",
  },
  {
    id: "postgresql",
    title: "PostgreSQL",
    description:
      "Relational modeling, migrations, and query design for durable business data.",
    icon: "Database",
  },
  {
    id: "aws",
    title: "AWS",
    description:
      "Cloud-native architectures on AWS with pragmatic cost and reliability trade-offs.",
    icon: "CloudCog",
  },
  {
    id: "azure",
    title: "Azure",
    description:
      "Enterprise cloud deployments and integrations on the Microsoft stack.",
    icon: "Cloud",
  },
  {
    id: "gcp",
    title: "GCP",
    description:
      "Managed services and data platforms on Google Cloud when the workload fits.",
    icon: "CloudSun",
  },
  {
    id: "devops",
    title: "DevOps",
    description:
      "CI/CD, environments, and release discipline that keep delivery predictable.",
    icon: "GitBranch",
  },
  {
    id: "system-design",
    title: "System Design",
    description:
      "Capacity, consistency, and failure modes considered before the first PR.",
    icon: "Network",
  },
  {
    id: "api-design",
    title: "API Design",
    description:
      "Versioned, documented HTTP and event APIs that clients can rely on.",
    icon: "Webhook",
  },
  {
    id: "auth",
    title: "Authentication",
    description:
      "Identity, sessions, OAuth, and tenant-aware authorization models.",
    icon: "ShieldCheck",
  },
  {
    id: "performance",
    title: "Performance Optimization",
    description:
      "Profiling, caching, and architectural fixes for measurable latency gains.",
    icon: "Gauge",
  },
  {
    id: "ai",
    title: "AI Engineering",
    description:
      "Practical AI integration into products — retrieval, tooling, and guardrails.",
    icon: "Sparkles",
  },
];

export const openSourceProjects: OpenSourceProject[] = [
  {
    id: "nestjs-microservice-starter",
    name: "NestJS Microservice Starter Kit",
    description:
      "Production-ready community edition for scalable backend applications — modular NestJS structure, messaging, and operational defaults.",
    /** Update: replace with the real repository URL */
    repoUrl: "https://github.com/jaswantjatav/nestjs-microservice-starter",
    stars: 0,
    forks: 0,
    language: "TypeScript",
    topics: ["nestjs", "microservices", "starter"],
    featured: true,
  },
  {
    id: "ast-code-review",
    name: "AST Code Review Tool",
    description:
      "Static analysis and review assistance powered by AST insights. Coming soon.",
    repoUrl: "https://github.com/jaswantjatav",
    stars: 0,
    forks: 0,
    language: "TypeScript",
    topics: ["ast", "code-review", "devtools"],
    comingSoon: true,
  },
  {
    id: "saas-starter",
    name: "SaaS Starter",
    description:
      "Open foundations for multi-tenant SaaS — auth, tenancy, and billing hooks. Coming soon.",
    repoUrl: "https://github.com/jaswantjatav",
    stars: 0,
    forks: 0,
    language: "TypeScript",
    topics: ["saas", "multi-tenant", "starter"],
    comingSoon: true,
  },
  {
    id: "ai-developer-toolkit",
    name: "AI Developer Toolkit",
    description:
      "Utilities and patterns for integrating AI into engineering workflows. Coming soon.",
    repoUrl: "https://github.com/jaswantjatav",
    stars: 0,
    forks: 0,
    language: "TypeScript",
    topics: ["ai", "devtools", "llm"],
    comingSoon: true,
  },
];

export const products: Product[] = [
  {
    id: "msk-v1",
    name: "Microservice Starter Kit",
    version: "V1",
    summary:
      "Commercial, production-ready NestJS microservice foundation with enterprise conventions baked in.",
    features: [
      "Modular service scaffolding",
      "Messaging & API patterns",
      "Auth & config baselines",
      "Observability hooks",
    ],
    audience: "Backend teams shipping microservices faster",
    href: siteConfig.company.url,
    badge: "Commercial",
  },
  {
    id: "saas-v2",
    name: "Professional SaaS Platform",
    version: "V2",
    summary:
      "A complete professional SaaS platform for product teams that need tenancy, auth, and growth-ready architecture.",
    features: [
      "Multi-tenant core",
      "Role-based access",
      "Subscription-ready structure",
      "Admin & operator flows",
    ],
    audience: "Startups and product companies building SaaS",
    href: siteConfig.company.url,
    badge: "Commercial",
  },
  {
    id: "enterprise-v3",
    name: "Enterprise SaaS Platform",
    version: "V3",
    summary:
      "Enterprise-grade SaaS platform designed for compliance-minded orgs, complex tenancy, and scale.",
    features: [
      "Advanced tenancy models",
      "Enterprise integrations",
      "Hardened security defaults",
      "Architecture for scale",
    ],
    audience: "Enterprises and ISVs with demanding requirements",
    href: siteConfig.company.url,
    badge: "Enterprise",
  },
];

export const services: Service[] = [
  {
    id: "solution-architecture",
    title: "Solution Architecture",
    description:
      "End-to-end architecture for platforms that must scale, integrate, and stay operable.",
    icon: "DraftingCompass",
  },
  {
    id: "saas-development",
    title: "SaaS Development",
    description:
      "Design and build multi-tenant SaaS products from foundation through first production release.",
    icon: "Rocket",
  },
  {
    id: "enterprise-software",
    title: "Enterprise Software",
    description:
      "Complex business systems with clear domains, integrations, and long-term maintainability.",
    icon: "Building2",
  },
  {
    id: "cloud-architecture",
    title: "Cloud Architecture",
    description:
      "AWS, Azure, and GCP topologies aligned to cost, reliability, and team skill.",
    icon: "CloudCog",
  },
  {
    id: "api-development",
    title: "API Development",
    description:
      "Public and internal APIs with versioning, auth, and documentation that clients trust.",
    icon: "Webhook",
  },
  {
    id: "technical-consulting",
    title: "Technical Consulting",
    description:
      "Focused engagement on architecture decisions, risk, and delivery strategy.",
    icon: "MessagesSquare",
  },
  {
    id: "code-review",
    title: "Code Review",
    description:
      "Structured reviews for quality, security, and architectural consistency.",
    icon: "ScanSearch",
  },
  {
    id: "performance",
    title: "Performance Optimization",
    description:
      "Diagnose bottlenecks and ship measurable improvements in latency and cost.",
    icon: "Gauge",
  },
  {
    id: "modernization",
    title: "System Modernization",
    description:
      "Evolve legacy systems toward modular, cloud-native, and maintainable architectures.",
    icon: "RefreshCw",
  },
];

export const articles: Article[] = [
  {
    id: "microservices-boundaries",
    title: "Drawing Service Boundaries That Survive Production",
    summary:
      "Practical heuristics for decomposing monoliths without creating a distributed mess.",
    category: "Architecture",
    readingTime: "8 min",
    coverImage: "/images/articles/microservices.svg",
    /** Update: point to real CyberInfoware or Medium URL */
    href: "https://www.cyberinfoware.com",
    source: "CyberInfoware Blog",
    publishedAt: "2025-11-12",
  },
  {
    id: "multi-tenant-patterns",
    title: "Multi-Tenant SaaS: Isolation Patterns That Scale",
    summary:
      "Shared vs siloed data, auth context, and operational trade-offs for growing SaaS.",
    category: "SaaS",
    readingTime: "10 min",
    coverImage: "/images/articles/multi-tenant.svg",
    href: "https://www.cyberinfoware.com",
    source: "CyberInfoware Blog",
    publishedAt: "2025-09-03",
  },
  {
    id: "nestjs-production",
    title: "NestJS in Production: Conventions That Pay Off",
    summary:
      "Modules, messaging, config, and observability defaults that keep teams moving.",
    category: "Backend",
    readingTime: "7 min",
    coverImage: "/images/articles/nestjs.svg",
    href: "https://medium.com",
    source: "Medium",
    publishedAt: "2025-06-18",
  },
];

export const architectures: ArchitectureItem[] = [
  {
    id: "api-gateway",
    title: "API Gateway",
    description:
      "Edge routing, auth enforcement, rate limiting, and composition for client-facing APIs.",
    diagram: "api-gateway",
  },
  {
    id: "microservices",
    title: "Microservices",
    description:
      "Domain services with independent deployability and explicit inter-service contracts.",
    diagram: "microservices",
  },
  {
    id: "event-driven",
    title: "Event-Driven Architecture",
    description:
      "Async workflows with brokers, outbox patterns, and resilient consumers.",
    diagram: "event-driven",
  },
  {
    id: "multi-tenant-saas",
    title: "Multi-Tenant SaaS",
    description:
      "Tenant resolution, data isolation, and shared platform capabilities.",
    diagram: "multi-tenant",
  },
  {
    id: "auth-flow",
    title: "Authentication Flow",
    description:
      "Identity, sessions, tokens, and authorization across services and tenants.",
    diagram: "auth-flow",
  },
  {
    id: "cloud-architecture",
    title: "Cloud Architecture",
    description:
      "Regional deployment, managed data stores, and observability across the stack.",
    diagram: "cloud",
  },
];

/**
 * Placeholder testimonials — replace with real client/colleague quotes.
 */
export const testimonials: Testimonial[] = [
  {
    id: "t1",
    quote:
      "Jaswant brings clarity to complex platform decisions. The architecture held up as we scaled tenants and traffic.",
    name: "Alex Rivera",
    role: "VP Engineering",
    company: "Placeholder Client",
  },
  {
    id: "t2",
    quote:
      "Practical, production-minded guidance — from NestJS conventions to cloud topology. Our team leveled up quickly.",
    name: "Priya Nair",
    role: "Engineering Manager",
    company: "Placeholder Partner",
  },
  {
    id: "t3",
    quote:
      "The microservice foundations shortened our path to a stable release without cutting corners on quality.",
    name: "Marcus Chen",
    role: "CTO",
    company: "Placeholder Startup",
  },
];

/**
 * Static GitHub stats — swap getGitHubStats() to live API later.
 * Update these numbers periodically or wire to GitHub API.
 */
export const githubStatsFallback: GitHubStats = {
  repositories: 24,
  stars: 120,
  followers: 85,
  contributions: 2100,
};
