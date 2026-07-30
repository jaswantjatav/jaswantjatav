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
    "14+ years as an engineering leader and solution architect — NestJS, cloud-native platforms, multi-tenant SaaS, and AI-augmented systems. Microsoft Certified Azure AI Engineer Associate. Founder of CyberInfoware.",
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
    "Jaswant Jatav is an engineering leader and solution architect with 14+ years of experience across full-stack development, application architecture, cloud platforms, and technical leadership.",
    "His work spans NestJS microservices, microfrontends, multi-tenant SaaS, enterprise authentication with Keycloak, and event-driven systems on AWS and Azure — including AI-powered and agentic workflows.",
    "As founder of CyberInfoware, he builds production-ready starter kits and SaaS platforms, and consults with teams that need architecture quality without slowing delivery. He is a Microsoft Certified Azure AI Engineer Associate and an EXIN Agile Scrum Master.",
  ],
  focusAreas: [
    "SaaS Platforms",
    "Multi-Tenant Architecture",
    "Microservices",
    "Microfrontends",
    "API Design (REST & GraphQL)",
    "Cloud Native (AWS & Azure)",
    "Identity & Keycloak",
    "Event-Driven Systems",
    "Agentic AI & GenAI",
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
      "Building premium SaaS platforms, NestJS microservice starter kits, and consulting practices for teams that need production-grade foundations.",
    highlights: [
      "Commercial SaaS and microservice product lines",
      "Multi-tenant and cloud-native solution architecture",
      "Open-source community edition alongside enterprise offerings",
    ],
  },
  {
    id: "hoonar",
    role: "Lead Consultant",
    company: "Hoonar Tekwurks · Korn Ferry Talent Suite",
    period: "Apr 2025 — Present",
    summary:
      "Leading full-stack microservices and microfrontend delivery for an enterprise talent platform.",
    highlights: [
      "NestJS microservices secured behind AWS API Gateway",
      "React microfrontends with Vite Module Federation",
      "GitHub Actions CI/CD onto Red Hat OpenShift (Kubernetes)",
    ],
  },
  {
    id: "zenstack",
    role: "Principal Software Developer",
    company: "Zenstack · we360.ai (MyZen)",
    period: "May 2022 — Sep 2024",
    summary:
      "Principal architect for a high-throughput multi-tenant employee monitoring SaaS platform.",
    highlights: [
      "Multi-tenancy with dynamic subdomains, Keycloak realms, and Stripe billing",
      "Kafka ingestion pipelines into Cassandra at high volume",
      "Polyglot services across Spring Boot, FastAPI, Node.js, and React",
    ],
  },
  {
    id: "earlier",
    role: "Engineering Leadership & Consulting",
    company: "Enterprise & product engagements",
    period: "2011 — 2022",
    summary:
      "Progressive roles from developer to project manager and consultant across insurance, field service, real estate, government, and SaaS domains.",
    highlights: [
      "AWS/EKS architectures, SAP integrations, and high-availability APIs",
      "Team leadership for multi-domain Agile product delivery",
      "Full-stack platforms spanning Node.js, Java, PHP, Angular, and React",
    ],
  },
];

export const expertise: ExpertiseItem[] = [
  {
    id: "microservices",
    title: "Microservices",
    description:
      "Distributed NestJS and polyglot services with clear boundaries, gateways, and deployability.",
    icon: "Boxes",
  },
  {
    id: "microfrontends",
    title: "Microfrontends",
    description:
      "Module Federation architectures that split large enterprise UIs into independent teams and releases.",
    icon: "Component",
  },
  {
    id: "saas",
    title: "SaaS Platforms",
    description:
      "Multi-tenant SaaS with billing, workspaces, and operational foundations for B2B and B2C products.",
    icon: "Cloud",
  },
  {
    id: "multi-tenant",
    title: "Multi-Tenant Architecture",
    description:
      "Subdomain routing, realm isolation, and shared-platform patterns that scale safely.",
    icon: "Layers",
  },
  {
    id: "nestjs",
    title: "NestJS",
    description:
      "Modular NestJS backends with messaging, auth, and production conventions.",
    icon: "Server",
  },
  {
    id: "nodejs",
    title: "Node.js",
    description:
      "High-throughput Node and Express services with careful async design and resiliency.",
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
      "Component-driven React UIs, dashboards, and federated frontend modules.",
    icon: "Component",
  },
  {
    id: "angular",
    title: "Angular",
    description:
      "Enterprise Angular applications for complex domain workflows and admin platforms.",
    icon: "Globe",
  },
  {
    id: "nextjs",
    title: "Next.js",
    description:
      "Next.js apps and sites optimized for performance and maintainable delivery.",
    icon: "Globe",
  },
  {
    id: "api-design",
    title: "API Design",
    description:
      "REST and GraphQL APIs with versioning, auth, and contracts clients can rely on.",
    icon: "Webhook",
  },
  {
    id: "graphql",
    title: "GraphQL",
    description:
      "GraphQL APIs and data layers for flexible client queries and aggregated views.",
    icon: "Network",
  },
  {
    id: "keycloak",
    title: "Keycloak & Identity",
    description:
      "OIDC, SSO, JWT, and RBAC with Keycloak realms for multi-tenant authentication.",
    icon: "ShieldCheck",
  },
  {
    id: "kafka",
    title: "Kafka",
    description:
      "High-availability event streaming for ingestion pipelines and decoupled consumers.",
    icon: "Workflow",
  },
  {
    id: "rabbitmq",
    title: "RabbitMQ",
    description:
      "Reliable messaging for async workflows, retries, and service decoupling.",
    icon: "Workflow",
  },
  {
    id: "postgresql",
    title: "PostgreSQL",
    description:
      "Relational modeling, migrations, and query design for durable business data.",
    icon: "Database",
  },
  {
    id: "cassandra",
    title: "Cassandra",
    description:
      "Distributed NoSQL for high-write telemetry and time-series style workloads.",
    icon: "Database",
  },
  {
    id: "kubernetes",
    title: "Kubernetes",
    description:
      "Container orchestration on Kubernetes and OpenShift for cloud-native workloads.",
    icon: "Ship",
  },
  {
    id: "docker",
    title: "Docker",
    description:
      "Reproducible images, private registries, and local-to-prod parity for services.",
    icon: "Container",
  },
  {
    id: "aws",
    title: "AWS",
    description:
      "EC2, S3, RDS, ECS, API Gateway, CloudFront, and EKS-oriented architectures.",
    icon: "CloudCog",
  },
  {
    id: "azure",
    title: "Azure",
    description:
      "Microsoft Azure cloud delivery backed by Azure AI Engineer Associate certification.",
    icon: "Cloud",
  },
  {
    id: "devops",
    title: "DevOps & CI/CD",
    description:
      "GitHub Actions, Jenkins, and artifact pipelines that keep releases predictable.",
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
    id: "ai",
    title: "AI Engineering",
    description:
      "AI-augmented products, Copilot workflows, and practical GenAI integration.",
    icon: "Sparkles",
  },
  {
    id: "agentic-ai",
    title: "Agentic AI",
    description:
      "LangChain, LangGraph, MCP, multi-agent orchestration, and vector embeddings.",
    icon: "Brain",
  },
  {
    id: "performance",
    title: "Performance Optimization",
    description:
      "Profiling, caching, and architectural fixes for measurable latency and cost gains.",
    icon: "Gauge",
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
