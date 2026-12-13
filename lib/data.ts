export const profile = {
  name: "Usama Kaleem",
  title: "Full Stack | AI Engineer",
  tagline: "I build AI agents, LLM-powered automation and production SaaS platforms with Python, Django, React and TypeScript.",
  location: "Lahore, Pakistan",
  availability: "Open to on-site, hybrid and remote roles",
  email: "usamakaleem322@gmail.com",
  linkedin: "https://www.linkedin.com/in/usama-kaleem-318396240",
  cv: "/Usama_Kaleem_Full_Stack_AI_Engineer_CV.pdf",
  about: [
    "I'm a Full Stack and AI Engineer with 4 years of experience building production AI agents, LLM-powered automation and multi-tenant SaaS platforms with Python, Django, React and TypeScript on AWS.",
    "I built the first version of Sunset's codebase-aware Planning module and its planning conversation, which turn client requirements into reviewed, dependency-ordered build tickets with Claude, OpenAI and RAG. I also built the AI Companion, an in-app assistant that can only change a record after the user confirms, and worked on Nocturne, an agentic pipeline that codes those tickets, opens GitHub pull requests, runs AI review and deploys to AWS.",
    "Across my roles with Australian clients I've also built a CRM and project-management platform, a workforce roster system for a mining operator, a task-governance platform with Entra ID SSO and HR systems.",
  ],
  stats: [
    { value: "4", label: "Years building production software" },
    { value: "5", label: "Platforms delivered or contributed to" },
    { value: "2", label: "AI agents built or worked on" },
    { value: "AWS", label: "Certified Cloud Practitioner" },
  ],
};

export const skills = [
  { group: "AI & LLMs", items: ["Anthropic Claude API (Sonnet)", "OpenAI API (GPT-4o)", "Embeddings", "OpenAI Vector Stores", "RAG", "Structured JSON output", "Prompt engineering"] },
  { group: "Agents & Automation", items: ["AI agents", "Strands Agents", "Cursor cloud agents", "AI gateway (routing, fallback, cost logging)", "GitHub App & webhooks"] },
  { group: "Backend", items: ["Python", "Django", "Django REST Framework", "Django Channels", "Celery"] },
  { group: "Frontend & Mobile", items: ["React 19", "Next.js 15", "TypeScript", "React Native", "TanStack Query", "Redux Toolkit", "MUI", "Tailwind CSS"] },
  { group: "Data", items: ["PostgreSQL", "django-tenants", "MySQL", "MongoDB", "Redis", "Prisma"] },
  { group: "Cloud & DevOps", items: ["AWS (EC2, S3, IAM)", "Docker", "Nginx", "Gunicorn", "CI/CD", "GitHub Webhooks"] },
  { group: "Architecture & Security", items: ["Multi-tenant SaaS", "REST APIs", "WebSockets", "RBAC", "JWT", "SSO (Entra ID)", "OAuth"] },
  { group: "AI Tools", items: ["Claude Code", "Cursor", "GitHub Copilot", "ChatGPT", "Gemini", "DeepSeek", "Lovable"] },
];

export const experience = [
  {
    role: "Full Stack & AI Engineer",
    company: "Horizon Digital",
    place: "Perth, Australia (Remote)",
    period: "Nov 2023 - Present",
    points: [
      "Built the Planning Agent (LOOP) end to end in Django and React: it drafts a 5-section project blueprint, asks clarifying questions and generates build-ready tickets with acceptance criteria, dependency order and risk tier.",
      "Made planning codebase-aware: GitHub repositories and client documents are indexed into an OpenAI vector store and searched with file_search (RAG), so the AI plans against the real code.",
      "Built the planning conversation: the chat answers questions and flags gaps, then drafts the blueprint and tickets. Added plan version history, loop/board sync and suggested updates to dependent tickets after a refine.",
      "Added AI quality gates before tickets reach the board: a scope coverage check and a ticket consistency check.",
      "Built the AI Companion, an in-app assistant that reads records through permission-checked tools and proposes one change at a time. Changes apply only after the user confirms, enforced on the server: single use, 10-minute expiry and no transcript stored.",
      "Worked on Nocturne, the dev-automation agent that takes planned tickets through coding, pull requests, AI review and deployment; contributed the GitHub service for file retrieval and the codebase context it uses.",
      "Built core features of Sunset, a multi-tenant SaaS CRM and project-management platform (PostgreSQL schema-per-tenant, Celery, Redis, WebSockets, React 19 + TypeScript).",
    ],
  },
  {
    role: "AI Engineer",
    company: "AuraTek AI (formerly Horizon Digital Pakistan)",
    place: "Lahore, Pakistan (Hybrid)",
    period: "Nov 2023 - Present",
    points: [
      "Built AI features with Claude as the writer and OpenAI for embeddings and retrieval, with automatic fallback to OpenAI when Claude is unavailable.",
      "Built a shared AI service layer that routes requests to OpenAI or Anthropic and logs token usage and cost for every call.",
      "Built a multi-step document-generation workflow that drafts client delivery documents from live project data, running asynchronously with retries.",
      "Improved AI output quality with system-prompt tuning, structured JSON output with fixed schemas, example-based prompting, validation with retries and human review.",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Virtual Technologies",
    place: "Lahore, Pakistan (On-site)",
    period: "2022 - 2023",
    points: [
      "Developed responsive, component-based React.js interfaces from design mockups for multiple client web applications.",
      "Integrated REST APIs with async data fetching, loading and error states.",
    ],
  },
];

export type CaseStudy = {
  slug: string;
  name: string;
  short: string;
  category: string;
  role: string;
  period: string;
  accent: string;
  tags: string[];
  overview: string;
  problem: string;
  responsibilities: string[];
  features: { title: string; text: string }[];
  architecture: { title: string; steps: string[]; notes: string[] };
  challenges: { title: string; text: string }[];
  stack: { group: string; items: string[] }[];
  takeaways: string[];
};

export const projects: CaseStudy[] = [
  {
    slug: "planning-agent",
    name: "Planning Agent (LOOP)",
    short: "Codebase-aware AI agent that turns requirements into build-ready tickets",
    category: "AI Agent",
    role: "Built end to end (backend + frontend)",
    period: "2026 - Present",
    accent: "from-indigo-400 to-purple-500",
    tags: ["Claude", "OpenAI", "RAG", "Embeddings", "Django", "React 19"],
    overview:
      "The Planning Agent turns a client requirement, plus the client's real GitHub codebase and documents, into a reviewed, dependency-ordered set of build-ready tickets. AI drafts every step and a human approves before anything is saved.",
    problem:
      "Turning a client requirement into a plan and build-ready tickets took long manual analysis, and plans often ignored what the existing codebase already did.",
    responsibilities: [
      "Built the module end to end across the Django backend and the React/TypeScript frontend.",
      "Built codebase-aware planning: indexing linked GitHub repositories and documents for retrieval.",
      "Built the planning conversation: it answers questions, discusses the plan, flags gaps, then drafts the blueprint and tickets.",
      "Added plan version history, loop/board sync and suggested updates to dependent tickets after a refine.",
      "Added the scope coverage and ticket consistency checks that run before tickets are sent to the board.",
    ],
    features: [
      { title: "Knowledge Base (RAG)", text: "The client's repo is scanned and filtered, GPT-4o writes a code-overview document, and everything is indexed into an OpenAI Vector Store. The index is tied to the commit and reused until the code changes." },
      { title: "5-section blueprint", text: "Business Context, Scope, Risks, Solution Architecture and Change Management are drafted in parallel, each grounded in retrieved code and documents." },
      { title: "Skills picked by embeddings", text: "OpenAI embeddings rank versioned planning skills per section, so the planning method improves without a code release, at a fraction of a chat call's cost." },
      { title: "Planning chat", text: "A chat that answers questions, discusses trade-offs and flags gaps before tickets are generated." },
      { title: "Ticket generation", text: "Claude returns tickets as structured JSON with acceptance criteria, risk tier and agent/human mode, ordered data, backend, UI, then tests." },
      { title: "Quality gates + human ship", text: "Scope coverage and ticket consistency checks run first; a person reviews, and exactly what was approved is saved, with no silent regeneration." },
    ],
    architecture: {
      title: "Planning flow",
      steps: ["Requirement + repos", "Knowledge Base (OpenAI)", "Draft blueprint (Claude)", "Clarify chat", "Generate tickets (JSON)", "Quality checks", "Human ships to board"],
      notes: [
        "Claude (Sonnet) is the writer for plan sections, overviews and tickets, at temperature 0.3 for consistent output.",
        "OpenAI is the knowledge and search layer (embeddings, Vector Store, file_search) and the automatic fallback when Claude is unavailable.",
        "Code owns the guardrails: the ticket JSON shape and dependency ordering, so a skill edit cannot break parsing.",
      ],
    },
    challenges: [
      { title: "Planning against real code", text: "A model that only sees the requirement guesses. Retrieval over the indexed repo grounds every section in what the code already does." },
      { title: "Keeping cost down", text: "Embeddings for skill selection, index reuse per commit, incremental indexing and faster models where quality allows keep each run cheap." },
      { title: "Trustworthy output", text: "Structured JSON, validation with retries, consistency checks and human approval stop bad AI output before it reaches the board." },
    ],
    stack: [
      { group: "AI", items: ["Anthropic Claude (Sonnet)", "OpenAI GPT-4o", "text-embedding-3-small", "OpenAI Vector Stores", "file_search"] },
      { group: "Backend", items: ["Python", "Django", "Django REST Framework", "Celery", "PostgreSQL"] },
      { group: "Frontend", items: ["React 19", "TypeScript", "MUI", "TanStack Query"] },
    ],
    takeaways: [
      "Grounding LLM output in real data with RAG.",
      "Combining two AI vendors for quality, retrieval and resilience.",
      "Keeping a human in the loop for client-facing AI work.",
    ],
  },
  {
    slug: "nocturne",
    name: "Nocturne",
    short: "Agentic pipeline that codes tickets, opens PRs, runs AI review and deploys",
    category: "AI Automation",
    role: "Worked on with the team",
    period: "2026 - Present",
    accent: "from-sky-400 to-indigo-500",
    tags: ["AI Agents", "Cursor", "GitHub", "Strands Agents", "AWS"],
    overview:
      "Nocturne takes the tickets the Planning Agent ships and drives each one through code, pull request, AI review, CI fixes and deployment, with safety limits and a human handoff.",
    problem:
      "Moving planned tickets into code, pull requests, review and deployment needed constant manual handoffs between developers, reviewers and DevOps.",
    responsibilities: [
      "Built the Planning Agent that feeds Nocturne its tickets.",
      "Contributed the GitHub service for file retrieval and the codebase context Nocturne uses.",
    ],
    features: [
      { title: "Context-rich coding", text: "Each ticket goes to a Cursor cloud coding agent with a context pack: the LOOP plan, the repo's AGENTS.md and CLAUDE.md conventions, project documents and earlier tickets." },
      { title: "Pull requests", text: "The coding agent opens a GitHub pull request for every ticket." },
      { title: "AI review + CI loop", text: "AI review and GitHub Actions results send failures back to the same agent, capped at 12 fix rounds per ticket before a person takes over." },
      { title: "Deterministic deploys", text: "Per-environment deploys and teardowns on AWS from each repo's committed deploy contract, with dedicated IAM roles." },
      { title: "Cost and cleanup", text: "When a ticket ends its agent is released and the cost per ticket is recorded." },
      { title: "Safe context", text: "Secrets are masked and the context pack only holds what the run's starter is allowed to see." },
    ],
    architecture: {
      title: "Ticket flow",
      steps: ["Planning Agent ships", "Cursor agent codes", "GitHub PR", "AI review + CI", "Deploy to AWS", "Release agent, record cost"],
      notes: [
        "Fixed code drives every step (code, review, fix, finish); AI only codes and reviews. The earlier LLM orchestrator was removed for predictability.",
        "Safety caps: 12 review/fix rounds per ticket, 20 coding runs per PR, 3 hours of coding per ticket, then escalation to a person.",
        "GitHub webhooks keep ticket status in sync with pull requests and CI.",
      ],
    },
    challenges: [
      { title: "Keeping an autonomous agent safe", text: "Round and time caps, human escalation, secret masking and permission-gated context keep the agent bounded." },
      { title: "Predictable workflows", text: "Letting code control the workflow and AI do the creative work made results repeatable." },
    ],
    stack: [
      { group: "Agents", items: ["Cursor cloud agents", "Strands Agents", "Anthropic Claude", "OpenAI"] },
      { group: "Platform", items: ["Django", "Celery", "PostgreSQL", "GitHub App & webhooks", "GitHub Actions"] },
      { group: "Cloud", items: ["AWS (IAM, S3)", "Docker"] },
    ],
    takeaways: [
      "Designing guardrails for autonomous AI agents.",
      "Connecting planning, coding, review and deployment into one pipeline.",
    ],
  },
  {
    slug: "sunset",
    name: "Sunset",
    short: "Multi-tenant CRM & project-management SaaS with AI-assisted planning",
    category: "SaaS Platform",
    role: "Full Stack & AI Developer",
    period: "Nov 2023 - Present",
    accent: "from-cyan-400 to-blue-500",
    tags: ["Django", "React 19", "PostgreSQL", "Multi-tenant", "AI"],
    overview:
      "Sunset is a multi-tenant SaaS platform that brings CRM and project delivery into one product. Each client organisation gets its own isolated workspace covering clients, opportunities, contracts, invoicing, projects, tasks, sprints, timesheets and bookings.",
    problem:
      "Delivery teams were splitting their work across separate tools for sales, project tracking, time and invoicing. The goal was one platform that many organisations could use at the same time, with each organisation's data fully isolated and the whole system maintainable by a small engineering team.",
    responsibilities: [
      "Built features across both the Django backend and the React/TypeScript frontend.",
      "Designed the multi-tenant data architecture and the service-layered backend structure used by every domain app.",
      "Built and maintained CRM, project-delivery, integration and AI features end to end, from data model to UI.",
      "Worked within enforced standards: feature-branch Git workflow, mandatory pull-request review and a 400-line-per-file limit.",
    ],
    features: [
      { title: "Schema-per-tenant isolation", text: "Every organisation lives in its own PostgreSQL schema, resolved from the request subdomain, with shared data (organisations, domains, system users, audit log) kept in a public schema." },
      { title: "CRM suite", text: "Clients, contacts, opportunities on a Kanban pipeline, contracts, invoices and rate cards, connected to Xero for accounting." },
      { title: "Project delivery", text: "Projects, tasks, sprints, timesheets, milestones, bookings and time off, with role-based permissions throughout." },
      { title: "AI Planning Agent", text: "A codebase-aware planning agent that turns client requirements, the real GitHub code and project documents into reviewed, dependency-ordered build tickets with Claude, OpenAI and RAG (see its own case study)." },
      { title: "Nocturne dev automation", text: "Planned tickets go to Cursor coding agents, which open GitHub pull requests; AI review and CI-fix rounds run with safety caps, and deploys run per environment on AWS (see its own case study)." },
      { title: "Real-time & background work", text: "WebSocket updates through Django Channels, and Celery workers with Redis for scheduled and long-running jobs." },
    ],
    architecture: {
      title: "Request flow",
      steps: ["Subdomain", "Tenant schema", "View", "Service", "Serializer", "Model", "PostgreSQL"],
      notes: [
        "Every domain app follows the same layering: views handle HTTP, services hold business logic, serializers validate data and models own persistence.",
        "The React frontend keeps server state in TanStack Query with a central query-key factory, and uses MUI v7 with a shared component library.",
        "JWT authentication with short-lived access tokens, permission-based route guards on the frontend and role-based access control on the backend.",
      ],
    },
    challenges: [
      { title: "Keeping every tenant schema in sync", text: "With one schema per organisation, a model change has to be applied to the public schema and every tenant schema. Migrations run across all schemas in a single step, so no tenant is left behind with a missing column." },
      { title: "Scaling a large codebase", text: "At around 400,000 lines and 2,200 files, consistency matters more than cleverness. A strict service layer, shared UI components and a file-size limit keep new features predictable to build and review." },
      { title: "Adding AI without lock-in", text: "All model calls go through one AI service layer that can route to OpenAI or Anthropic and logs token usage and cost per call, so features don't depend on a single provider." },
    ],
    stack: [
      { group: "Backend", items: ["Python", "Django 5.2", "Django REST Framework", "django-tenants", "Django Channels", "Celery", "Redis"] },
      { group: "Frontend", items: ["React 19", "TypeScript", "Vite", "MUI v7", "TanStack Query", "React Router"] },
      { group: "Data & Cloud", items: ["PostgreSQL", "AWS S3", "Docker"] },
      { group: "Integrations", items: ["Xero", "SendGrid", "GitHub API & Webhooks", "OpenAI API", "Anthropic API"] },
    ],
    takeaways: [
      "Designing multi-tenancy at the database level from day one.",
      "Keeping a large codebase consistent with clear layering and review standards.",
      "Integrating AI features behind a provider-agnostic service layer.",
    ],
  },
  {
    slug: "smart-roster",
    name: "Smart Roster",
    short: "Workforce & FIFO roster management for an Australian mining operator",
    category: "Enterprise Platform",
    role: "Full Stack Contributor",
    period: "Key project",
    accent: "from-amber-400 to-orange-500",
    tags: ["Django", "React", "Redux", "Real-time", "Mining"],
    overview:
      "Smart Roster is an enterprise rostering platform for an Australian mining and fly-in fly-out (FIFO) workforce operator. It manages personnel, rosters and swings, flight and accommodation bookings, compliance and change requests in one system.",
    problem:
      "FIFO operations depend on getting the right people to remote sites on the right swing, with flights and accommodation booked and compliance up to date. Doing this across spreadsheets and email leads to booking conflicts and missed approvals.",
    responsibilities: [
      "Contributed to the platform across the React frontend and the Django backend.",
      "Built and maintained features for rosters, bookings, approval workflows and notifications.",
      "Worked with a release flow spanning dev, QA, UAT and production environments.",
    ],
    features: [
      { title: "Personnel & rosters", text: "Personnel records, rosters and swing patterns for site-based crews." },
      { title: "Travel & accommodation", text: "Flight and accommodation bookings tied to each worker's roster." },
      { title: "Compliance tracking", text: "Visibility of each worker's compliance status alongside their schedule." },
      { title: "Change-request approvals", text: "Structured approval workflows for roster changes instead of ad-hoc email." },
      { title: "Real-time notifications", text: "Live updates pushed to users through WebSockets." },
      { title: "Reporting & exports", text: "A reporting module with PDF and Excel exports of rosters and operational data." },
    ],
    architecture: {
      title: "System overview",
      steps: ["React + Redux UI", "Django REST API", "Celery workers", "PostgreSQL", "Redis"],
      notes: [
        "The backend is split into focused Django apps: personnel, flight management, accommodation management, compliance, change requests, task and project management, notifications and reporting.",
        "Django Channels served over Daphne powers real-time notifications, consumed in the React app over WebSockets.",
        "Role-based access control across modules, backed by dedicated permission tests.",
        "Celery with Redis handles background and scheduled work.",
        "Dockerised services with file storage on AWS S3, deployed across four environments.",
      ],
    },
    challenges: [
      { title: "Coordinating many moving parts", text: "A single roster change can affect flights, accommodation and compliance. Approval workflows and notifications keep everyone working from the same up-to-date schedule." },
      { title: "Releasing safely", text: "With dev, QA, UAT and production environments, changes are verified step by step before they reach operations staff." },
    ],
    stack: [
      { group: "Backend", items: ["Python", "Django 4.2", "Django REST Framework", "Django Channels", "Celery", "Daphne"] },
      { group: "Frontend", items: ["React 18", "Redux", "Redux Thunk", "Ant Design", "Sass", "ExcelJS", "jsPDF"] },
      { group: "Data & Cloud", items: ["PostgreSQL", "Redis", "Docker", "AWS S3", "AWS Amplify"] },
    ],
    takeaways: [
      "Building for an operational, high-stakes domain.",
      "Real-time UX with WebSockets in a Django stack.",
      "Working within a multi-environment release process.",
    ],
  },
  {
    slug: "prok",
    name: "PROK",
    short: "Task & plan governance platform with enterprise single sign-on",
    category: "Productivity Platform",
    role: "Full Stack Developer (built end to end)",
    period: "Key project",
    accent: "from-violet-400 to-fuchsia-500",
    tags: ["Django", "React 19", "Entra ID SSO", "Kanban"],
    overview:
      "PROK is a task and plan governance platform. Work is organised into plans, buckets and tasks on Kanban boards, with parent and child tasks, configurable workflows and enterprise single sign-on.",
    problem:
      "Teams needed a governed way to plan and track work: clear task ownership, defined workflow steps, an audit trail and access controlled through their existing Microsoft identity, rather than a separate set of logins.",
    responsibilities: [
      "Built the platform end to end, from data model and API to the React frontend.",
      "Implemented Azure AD / Entra ID single sign-on with group-based role mapping.",
      "Designed granular permissions, including read-only access.",
    ],
    features: [
      { title: "Plans, buckets & Kanban", text: "Plans contain buckets of tasks on drag-and-drop Kanban boards built with dnd-kit." },
      { title: "Task hierarchies with rules", text: "Parent and child tasks with enforced rules: a parent task needs at least one child, and discussion happens on child tasks rather than parents." },
      { title: "Configurable workflows", text: "Workflow steps teams can configure to match their process." },
      { title: "Collaboration", text: "Comments with reactions, checklists and file attachments stored on S3." },
      { title: "Time & audit", text: "Time tracking per task and audit logging of changes." },
      { title: "Analytics dashboard", text: "An overview of progress across boards and tasks." },
    ],
    architecture: {
      title: "System overview",
      steps: ["Entra ID SSO", "React 19 SPA", "Django REST API", "PostgreSQL", "AWS S3"],
      notes: [
        "Users sign in with their Microsoft identity through MSAL. The backend reads the Entra ID group IDs from the token and maps them to application roles, so access is managed in Entra ID rather than hard-coded.",
        "Django REST Framework permission classes enforce ownership and read-only rules on plans, buckets and tasks, and the React UI hides actions a role cannot perform.",
        "Backend split into authentication, plans, governance and core apps.",
        "Served with Docker and Nginx over HTTPS, with a separate production configuration.",
      ],
    },
    challenges: [
      { title: "Mapping enterprise identity to app roles", text: "Translating Entra ID group membership into application roles lets organisations manage access centrally, without separate user administration in the app." },
      { title: "Governance without friction", text: "Audit logging and configurable workflows give control and traceability while keeping the Kanban experience simple for day-to-day users." },
    ],
    stack: [
      { group: "Backend", items: ["Python", "Django", "Django REST Framework"] },
      { group: "Frontend", items: ["React 19", "TypeScript", "MUI", "Redux Toolkit", "dnd-kit", "Recharts", "Vite"] },
      { group: "Data & Infra", items: ["PostgreSQL", "AWS S3", "Docker", "Nginx"] },
      { group: "Identity", items: ["Azure AD / Entra ID", "MSAL", "JWT"] },
    ],
    takeaways: [
      "Owning a product from database to UI.",
      "Implementing enterprise SSO and role mapping.",
      "Designing permission models that hold up in real organisations.",
    ],
  },
  {
    slug: "employmentpulse",
    name: "EmploymentPulse",
    short: "Leave, attendance & timesheet management with separate portals",
    category: "HR Platform",
    role: "Full Stack Developer",
    period: "Key project",
    accent: "from-emerald-400 to-teal-500",
    tags: ["Django 5.2", "Next.js 15", "Tailwind", "AWS"],
    overview:
      "EmploymentPulse is an HR platform with separate admin and employee portals for leave, attendance, timesheets, clients and projects, and employee onboarding.",
    problem:
      "Small and mid-sized teams often track leave, attendance and timesheets in spreadsheets, which makes balances hard to trust and approvals slow. The platform puts these in one place, with a clear split between what admins and employees can do.",
    responsibilities: [
      "Delivered the platform across the Django REST backend and the Next.js frontend.",
      "Built the admin and employee portals and the approval flows between them.",
      "Deployed it on AWS with Docker and HTTPS.",
    ],
    features: [
      { title: "Leave management", text: "Leave requests and approvals, configurable leave types and tracked balances." },
      { title: "Timesheets & attendance", text: "Timesheet entry and attendance records, including GPS-verified check-in." },
      { title: "Clients & projects", text: "Clients and projects that time can be logged against." },
      { title: "Onboarding", text: "Employee onboarding managed from the admin portal." },
      { title: "Two portals", text: "Separate admin and employee experiences, secured with JWT authentication." },
    ],
    architecture: {
      title: "System overview",
      steps: ["Next.js 15 portals", "Django REST API (JWT)", "PostgreSQL", "AWS (Docker, HTTPS)"],
      notes: [
        "API documented with drf-yasg (Swagger).",
        "Frontend built with Next.js 15, React 19, Tailwind CSS and Radix UI, with Recharts for reporting views.",
      ],
    },
    challenges: [
      { title: "Two audiences, one system", text: "Admins and employees need very different views of the same data. Separate portals with role-scoped APIs keep each experience focused and secure." },
      { title: "Trustworthy check-ins", text: "GPS-verified check-in adds location context to attendance records." },
    ],
    stack: [
      { group: "Backend", items: ["Python", "Django 5.2", "Django REST Framework", "JWT", "drf-yasg"] },
      { group: "Frontend", items: ["Next.js 15", "React 19", "Tailwind CSS", "Radix UI", "Recharts"] },
      { group: "Data & Cloud", items: ["PostgreSQL", "Docker", "AWS"] },
    ],
    takeaways: [
      "Designing role-based portals on a shared API.",
      "Shipping a Next.js + Django product to AWS.",
    ],
  },
  {
    slug: "personal-chef",
    name: "Personal Chef",
    short: "AI-powered meal planning and nutrition platform",
    category: "AI Product",
    role: "Full Stack Developer",
    period: "Key project",
    accent: "from-rose-400 to-pink-500",
    tags: ["Next.js 15", "OpenAI API", "Prisma", "PostgreSQL"],
    overview:
      "Personal Chef generates personalised meal plans from each client's nutritional targets, dietary restrictions, allergies and available ingredients, and manages a library of recipes.",
    problem:
      "Building meal plans by hand that respect nutrition targets, restrictions and allergies is slow and repetitive. The platform uses AI to draft plans quickly while keeping the rules that matter.",
    responsibilities: [
      "Built the full application on Next.js, from data model to UI.",
      "Built the meal-plan generation flow on the OpenAI API.",
      "Built recipe import from PDF and DOCX files, and PDF/DOCX export.",
    ],
    features: [
      { title: "AI meal plans", text: "Personalised plans generated from nutritional targets, restrictions, allergies and available ingredients." },
      { title: "Rich client profiles", text: "Calorie and macro targets, allergies, dislikes, dietary restrictions, meals and snacks per day, cuisine preferences and cooking-time limits." },
      { title: "Your recipes first", text: "Generation prioritises the chef's own uploaded recipes over outside suggestions, and labels every meal with its source." },
      { title: "Variety & validation", text: "Avoids repeating recent meals and validates the plan's nutritional balance against the client's targets." },
      { title: "Recipe library", text: "Uploaded recipes and meal plans parsed from PDF and DOCX into a structured knowledge base with nutrition per serving." },
      { title: "Export & history", text: "Plans exported to PDF and DOCX, with menu history and generation logging." },
      { title: "Authentication", text: "Secure sign-in with NextAuth." },
    ],
    architecture: {
      title: "System overview",
      steps: ["Next.js 15 app", "OpenAI API", "Prisma ORM", "PostgreSQL"],
      notes: [
        "The generator first gathers the client's profile and the chef's uploaded recipes, then sends a structured prompt to the OpenAI API.",
        "Prisma models cover users, client profiles, recipes and ingredients, uploaded documents, generated menus and generation history.",
        "Next.js App Router with API routes, NextAuth with a Prisma adapter, and Docker with Nginx for deployment.",
      ],
    },
    challenges: [
      { title: "Grounding AI in the chef's own recipes", text: "A generic model suggests generic food. Feeding the chef's uploaded recipes into the prompt first, and labelling each meal's source, keeps plans in the chef's own style and makes it clear what came from outside." },
      { title: "Messy input documents", text: "Recipes arrive as PDFs and Word files in many formats; parsing them into a structured library makes them reusable in future plans." },
    ],
    stack: [
      { group: "App", items: ["Next.js 15", "TypeScript", "NextAuth", "Tailwind CSS", "Radix UI", "Zod", "Zustand"] },
      { group: "AI & Documents", items: ["OpenAI API", "pdf-parse", "Mammoth", "docx", "jsPDF"] },
      { group: "Data & Infra", items: ["Prisma", "PostgreSQL", "Docker", "Nginx"] },
    ],
    takeaways: [
      "Applying AI where it saves real time, with validation around it.",
      "Document ingestion and export in a web product.",
    ],
  },
];
