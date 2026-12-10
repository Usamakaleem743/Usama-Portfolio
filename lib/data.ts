export const profile = {
  name: "Usama Kaleem",
  title: "AWS Certified Full Stack Engineer",
  tagline: "I build production SaaS platforms end to end with Python, Django, React and TypeScript.",
  location: "Lahore, Pakistan",
  availability: "Open to on-site, hybrid and remote roles",
  email: "usamakaleem322@gmail.com",
  linkedin: "https://www.linkedin.com/in/usama-kaleem-318396240",
  cv: "/Usama_Kaleem_Full_Stack_Engineer_CV.pdf",
  about: [
    "I'm a full stack engineer with 4 years of experience building production SaaS platforms, from multi-tenant database design and REST APIs to React frontends and Dockerised deployments on AWS.",
    "Across my roles I've worked on CRM and project-management platforms, workforce rostering for the mining sector, task governance with enterprise SSO and HR systems. I also add AI-powered features to products by integrating the OpenAI and Anthropic APIs.",
  ],
  stats: [
    { value: "4", label: "Years building production software" },
    { value: "5", label: "Platforms delivered or contributed to" },
    { value: "14", label: "Domain apps in my largest codebase" },
    { value: "AWS", label: "Certified Cloud Practitioner" },
  ],
};

export const skills = [
  { group: "Backend", items: ["Python", "Django", "Django REST Framework", "Django Channels", "Celery", "Node.js"] },
  { group: "Frontend & Mobile", items: ["React 19", "Next.js 15", "TypeScript", "React Native", "TanStack Query", "Redux Toolkit", "MUI", "Tailwind CSS"] },
  { group: "Data", items: ["PostgreSQL", "django-tenants", "MySQL", "MongoDB", "Redis", "Prisma"] },
  { group: "Cloud & DevOps", items: ["AWS (EC2, S3, IAM)", "Docker", "Nginx", "Gunicorn", "CI/CD", "GitHub Webhooks"] },
  { group: "Architecture & Security", items: ["Multi-tenant SaaS", "REST APIs", "WebSockets", "RBAC", "JWT", "SSO (Entra ID)", "OAuth"] },
  { group: "AI", items: ["OpenAI API", "Anthropic API", "Claude", "ChatGPT", "Gemini", "Cursor", "GitHub Copilot", "Lovable"] },
];

export const experience = [
  {
    role: "Full Stack Engineer",
    company: "Horizon Digital",
    place: "Perth, Australia (Remote)",
    period: "Nov 2023 - Present",
    points: [
      "Lead developer on Sunset, a multi-tenant SaaS CRM and project-management platform, authoring the majority of commits across a 400,000-line, 2,200-file codebase.",
      "Designed PostgreSQL schema-per-tenant multi-tenancy with django-tenants and a service-layered Django architecture across 14 domain apps.",
      "Delivered real-time and background processing with Django Channels and Celery/Redis, plus AWS S3, SendGrid and Xero integrations.",
    ],
  },
  {
    role: "Full Stack Engineer",
    company: "AuraTek AI (formerly Horizon Digital Pakistan)",
    place: "Lahore, Pakistan (Hybrid)",
    period: "Nov 2023 - Present",
    points: [
      "Built the AI Planning feature end to end, turning meeting transcripts and documents into project plans and development tickets via the OpenAI and Anthropic APIs.",
      "Built a development-automation module that links tasks to GitHub repositories, runs CI checks and automates per-environment deployments.",
      "Built a shared AI service layer and a multi-step document-generation workflow for client delivery documents.",
    ],
  },
  {
    role: "Front-End Developer",
    company: "Virtual Technologies",
    place: "Remote",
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
    slug: "sunset",
    name: "Sunset",
    short: "Multi-tenant CRM & project-management SaaS with AI-assisted planning",
    category: "SaaS Platform",
    role: "Lead Developer (full stack)",
    period: "Nov 2023 - Present",
    accent: "from-cyan-400 to-blue-500",
    tags: ["Django", "React 19", "PostgreSQL", "Multi-tenant", "AI"],
    overview:
      "Sunset is a multi-tenant SaaS platform that brings CRM and project delivery into one product. Each client organisation gets its own isolated workspace covering clients, opportunities, contracts, invoicing, projects, tasks, sprints, timesheets and bookings.",
    problem:
      "Delivery teams were splitting their work across separate tools for sales, project tracking, time and invoicing. The goal was one platform that many organisations could use at the same time, with each organisation's data fully isolated and the whole system maintainable by a small engineering team.",
    responsibilities: [
      "Lead developer, authoring the majority of commits across both the Django backend and the React/TypeScript frontend.",
      "Designed the multi-tenant data architecture and the service-layered backend structure used by every domain app.",
      "Built and maintained CRM, project-delivery, integration and AI features end to end, from data model to UI.",
      "Worked within enforced standards: feature-branch Git workflow, mandatory pull-request review and a 400-line-per-file limit.",
    ],
    features: [
      { title: "Schema-per-tenant isolation", text: "Every organisation lives in its own PostgreSQL schema, resolved from the request subdomain, with shared data (organisations, domains, system users, audit log) kept in a public schema." },
      { title: "CRM suite", text: "Clients, contacts, opportunities on a Kanban pipeline, contracts, invoices and rate cards, connected to Xero for accounting." },
      { title: "Project delivery", text: "Projects, tasks, sprints, timesheets, milestones, bookings and time off, with role-based permissions throughout." },
      { title: "AI-assisted planning", text: "A planning flow that turns meeting transcripts and project documents into structured plans and development-ready tickets, using the OpenAI and Anthropic APIs through a shared AI service layer." },
      { title: "Development automation", text: "Project tasks link to GitHub repositories; the platform runs CI checks and automates per-environment deployments, driven by GitHub webhooks." },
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
