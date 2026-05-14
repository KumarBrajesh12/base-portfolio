/**
 * Public portfolio copy — keep aligned with resume (public/Brajesh-kumar-chaurasiya-resume.pdf).
 * Update dates, employers, and metrics when your resume changes.
 */

export const PORTFOLIO_HERO = {
  role: 'Software Engineer',
  headlineLines: ['Reliable software', 'in production'],
  gradientPhrase: 'Full-stack · AWS · monitoring & alerts',
  summary:
    'I build and operate production software end to end: React / Next.js on the frontend, Node.js services and APIs on the backend, AWS for cloud infrastructure, and monitoring plus alerting (Grafana, Prometheus, CloudWatch) so issues are visible before users report them.',
} as const;

export const PORTFOLIO_ABOUT = {
  paragraphs: [
    'I ship features across the stack: responsive UIs with React and Next.js, reliable Node.js backends, and AWS-hosted infrastructure (compute, storage, networking) with CI/CD. I treat monitoring, dashboards, and alerting as part of the product—not an afterthought.',
    'With 3.5+ years in production engineering, I have worked on POS, logistics, collaboration, and payments-style domains—balancing performance, cost, and correctness on AWS-backed systems.',
  ],
  strengths: [
    'Frontend: React, Next.js, TypeScript, component-driven UI, performance basics',
    'Backend: Node.js, REST / GraphQL, microservices, caching, data modeling',
    'Cloud (AWS): ECS/EC2, S3, RDS, networking, containers, GitHub Actions',
    'Monitoring & alerting: Grafana, Prometheus, CloudWatch, logs, actionable alerts',
  ],
} as const;

/** Replace with figures you can substantiate from your resume or dashboards. */
export const PORTFOLIO_HIGHLIGHTS = [
  { value: '3.5+', label: 'Years in production engineering' },
  { value: 'Full-stack', label: 'Frontend + backend ownership' },
  { value: 'AWS', label: 'Primary cloud platform' },
  { value: 'Observe', label: 'Monitoring, metrics & alerting' },
] as const;

export const PORTFOLIO_EXPERIENCE = [
  {
    title: 'Software Engineer',
    company: 'BestPeers Infosystem',
    location: 'India · Remote-friendly delivery',
    period: 'Jan 2021 – Present',
    highlights: [
      'Built and maintained Node.js backends and React / Next.js frontends deployed on AWS (Docker, ECS-style workflows, RDS/S3 as appropriate).',
      'Defined dashboards, metrics, and alerting (Grafana, Prometheus, CloudWatch) so on-call and dev teams catch regressions and load issues early.',
      'Owned REST/GraphQL APIs, caching with Redis, SQL performance, and CI/CD through GitHub Actions with safe rollout patterns.',
      'Worked with product and QA on idempotent APIs, concurrency, and data integrity across multi-tenant and multi-store scenarios.',
    ],
  },
] as const;

export const PORTFOLIO_PRINCIPLES = [
  {
    title: 'Design for operations',
    body: 'Structured logging, metrics, tracing hooks, and runbooks—not an afterthought.',
  },
  {
    title: 'Make change safe',
    body: 'Feature flags, migrations with backfills, and incremental rollouts where risk warrants it.',
  },
  {
    title: 'Measure, then optimize',
    body: 'Profile hot paths, watch p95/p99, and validate improvements with before/after data.',
  },
] as const;

export const PORTFOLIO_CASE_STUDY = {
  title: 'Retail POS at scale',
  challenge:
    'Support many concurrent stores and registers without contention, stale reads, or fragile “happy path” only behavior.',
  approach:
    'Caching with Redis, horizontal scaling on AWS (including ECS/Fargate-style patterns where appropriate), and careful API and data-model design for inventory and checkout flows.',
  outcome:
    'Improved responsiveness under peak load and clearer failure modes—so the system degrades gracefully instead of silently corrupting state.',
} as const;

export type PortfolioProject = {
  name: string;
  tech: string[];
  context: string;
  contribution: string[];
  outcome: string;
  /** Add live URL or repo when you want the card to link out */
  href?: string;
};

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    name: 'Hello Backpack',
    tech: ['Next.js', 'TypeScript', 'WebSockets', 'WebRTC', 'PostgreSQL'],
    context:
      'Real-time collaboration product with video and messaging—availability, privacy, and client performance all matter.',
    contribution: [
      'End-to-end patterns for real-time channels, resilient reconnects, and secure handling of sensitive payloads.',
      'Frontend performance work aligned with Core Web Vitals and production monitoring.',
    ],
    outcome:
      'Stable real-time experience for large concurrent user bases; operational visibility into failures and slowness.',
    href: 'https://hellobackpack.com/',
  },
  {
    name: 'Truckpedia',
    tech: ['Node.js', 'MySQL', 'Redis', 'Kafka', 'Kubernetes'],
    context:
      'Logistics and fleet tracking with continuous GPS and domain events—ingestion, storage, and query paths must stay healthy.',
    contribution: [
      'Event-driven pipelines (Kafka) for high-volume telemetry and downstream consumers.',
      'SQL indexing and query shaping for fleet and shipment dashboards.',
    ],
    outcome:
      'Faster analytical queries and dependable event processing at high daily volume.',
    href: 'https://truckpedia.io/main',
  },
  {
    name: 'Pony UP POS',
    tech: ['Node.js', 'MongoDB', 'Redis', 'AWS ECS', 'Docker'],
    context:
      'Distributed point-of-sale for retail chains: real-time inventory and checkout across many stores and devices.',
    contribution: [
      'Service boundaries and APIs for multi-store sync, with attention to race conditions and retries.',
      'Redis-backed caching and horizontal scaling patterns for peak traffic.',
    ],
    outcome:
      'Stronger throughput and lower latency on core APIs during busy periods; more predictable behavior under load.',
  },
  {
    name: 'Makua Fintech',
    tech: ['Next.js', 'TypeScript', 'Stripe', 'AWS KMS', 'PostgreSQL'],
    context:
      'Payments and donations for nonprofits—correctness, auditability, and fraud resistance are non-negotiable.',
    contribution: [
      'Idempotent payment flows, secure key handling (KMS), and tracing for money movement.',
      'Hardening around webhooks, reconciliation, and failure recovery.',
    ],
    outcome:
      'High-volume, low-error processing with a clear story for “what happened to this payment?” when support asks.',
  },
];

export const PORTFOLIO_TECH_CATEGORIES: {
  id: string;
  skills: string[];
}[] = [
  { id: 'Languages', skills: ['JavaScript', 'TypeScript', 'SQL'] },
  {
    id: 'Frontend',
    skills: ['React', 'Next.js', 'Redux', 'Tailwind CSS', 'Material UI', 'Storybook', 'PWA'],
  },
  {
    id: 'Backend',
    skills: ['Node.js', 'Express', 'GraphQL', 'REST', 'Microservices', 'WebSockets'],
  },
  {
    id: 'Data',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Prisma', 'TypeORM', 'Mongoose'],
  },
  {
    id: 'Cloud & DevOps',
    skills: ['AWS (ECS, EC2, S3, RDS)', 'Docker', 'Kubernetes', 'GitHub Actions', 'CI/CD'],
  },
  {
    id: 'Observability',
    skills: ['Grafana', 'Prometheus', 'CloudWatch', 'metrics & dashboards', 'alerting & on-call', 'structured logging', 'SLOs'],
  },
  { id: 'Security', skills: ['JWT', 'OAuth 2.0', 'API hardening', 'VPC', 'CORS', 'secrets hygiene'] },
  { id: 'Quality', skills: ['Jest', 'Cypress', 'React Testing Library', 'code review', 'TDD where it pays'] },
];
