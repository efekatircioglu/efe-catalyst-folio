export interface ExperienceEntry {
  id: number;
  title: string;
  organization: string;
  location: string;
  dateRange: string;
  category: "Engineering" | "Certification";
  sortOrder: number;
  bullets: string[];
}

export const experienceData: ExperienceEntry[] = [
  {
    id: 2,
    title: "Software Engineer",
    organization: "ChatBlu AI",
    location: "London, United Kingdom",
    dateRange: "Oct 2026 - Nov 2026",
    category: "Engineering",
    sortOrder: 202610,
    bullets: [
      "Shipped a multi-tenant hospitality AI platform from MVP to production for a 16-hotel chain, owning the FastAPI backend, client sandbox validation, and live deployment.",
      "Architected a single multi-tenant adapter abstracting Oracle OPERA Cloud and Mews via OAuth 2.0 and webhooks, powering live guest sync and PostgreSQL-backed reservation orchestration at 350 ms p50 latency.",
      "Launched a WhatsApp guest messaging channel via Meta Cloud API and 360dialog, decoupling LLM response generation into background workers to handle real-time guest messaging across properties.",
      "Engineered a signed webhook replay harness for Twilio and Retell with daily smoke suites, lifting end-to-end guest journey pass rates from 87% to 100% ahead of production launch."
    ]
  },
  {
    id: 1,
    title: "Technology Intern",
    organization: "ICBC Standard Bank",
    location: "London, United Kingdom",
    dateRange: "Jun 2026 - Sep 2026",
    category: "Engineering",
    sortOrder: 202606,
    bullets: [
      "Designed and implemented an end-to-end TeamCity CI/CD pipeline that autonomously extracts Markdown, validates it via Copilot, and publishes updates to Confluence — a reusable automation framework that removes knowledge-sharing bottlenecks.",
      "Delivered a production-ready application by rescuing a stalled migration from AngularJS 1.8 to Angular 22 within a .NET/C# stack, resolving npm dependency conflicts, mitigating legacy vulnerabilities, and validating 36 REST API endpoints via Swagger.",
      "Increased line and branch test coverage by running MSTest, Rhino Mocks, and Jasmine suites in Visual Studio, resolving 5 hidden bugs and cleaning legacy code.",
      "Minimized token overhead and streamlined LLM processing by developing a reusable skills library to tokenize and restructure legacy technical documentation, patching gaps across 41 Legal & Compliance applications and data feeds."
    ]
  },
  {
    id: 3,
    title: "Software Engineer",
    organization: "King's Labs",
    location: "London, United Kingdom",
    dateRange: "Dec 2025 - Apr 2026",
    category: "Engineering",
    sortOrder: 202512,
    bullets: [
      "Built a client communication platform in a 7-person Agile team, deploying an ElevenLabs AI voice agent that handles customer calls and routes extracted data into a personalized WhatsApp chatbot.",
      "Engineered RESTful APIs and scalable relational schemas to synchronize a 74k+ line Python & TypeScript codebase, driving the full Software Development Lifecycle from client requirements into a production environment.",
      "Configured GitHub Actions CI/CD running 595 tests at 94% backend and 97% frontend coverage."
    ]
  }
];
