export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceDefinition {
  slug: string;
  name: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  heroBadge: string;
  h1: string;
  lead: string;
  overviewTitle: string;
  overviewParagraphs: string[];
  deliverables: ServiceDeliverable[];
  useCases: { title: string; detail: string }[];
  techStack: string[];
  whySoftvarse: string[];
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export const SERVICE_PAGES: ServiceDefinition[] = [
  {
    slug: "custom-software-development",
    name: "Custom Software Development",
    shortTitle: "Custom Software",
    seoTitle: "Custom Software Development Company in India",
    metaDescription:
      "End-to-end custom software development for startups and enterprises in India and worldwide. Built with clean architecture, full IP ownership, and agile sprints.",
    heroBadge: "Bespoke Engineering",
    h1: "Custom Software Development Services",
    lead:
      "We design, architect, and build tailored software systems that solve real operational bottlenecks—without forcing your workflows into rigid off-the-shelf tools.",
    overviewTitle: "Software Engineered Around Your Operations",
    overviewParagraphs: [
      "Off-the-shelf tools often break down when your business processes, compliance rules, or integrations become unique. Softvarse Solutions engineers custom software from the ground up so your platform adapts to your business—not the other way around.",
      "From internal workflow tools and API middleware to multi-department enterprise systems and investor-ready startup MVPs, our team delivers maintainable codebases with full source code ownership transferred directly to you.",
    ],
    deliverables: [
      {
        title: "Product Architecture & Discovery",
        description:
          "Requirements mapping, data modeling, API contracts, and technical specifications before coding begins.",
      },
      {
        title: "Full-Stack Application Engineering",
        description:
          "Scalable frontends, reliable backend services, role-based access control, and automated testing.",
      },
      {
        title: "API & Legacy System Integration",
        description:
          "REST and GraphQL integrations connecting payment gateways, CRMs, accounting software, and third-party tools.",
      },
      {
        title: "Deployment & Ongoing Support",
        description:
          "Cloud deployment, monitoring, documentation, and optional post-launch SLA maintenance.",
      },
    ],
    useCases: [
      {
        title: "Startup MVPs & Proof of Concepts",
        detail: "Focused core features built on clean foundations ready for early adopters and future scaling.",
      },
      {
        title: "Legacy Software Modernization",
        detail: "Re-architecting outdated desktop or monolithic tools into fast, secure cloud web applications.",
      },
      {
        title: "Internal Operations Portals",
        detail: "Custom dashboards, approval workflows, reporting tools, and automated billing systems.",
      },
    ],
    techStack: ["Next.js", "React", "Node.js", "TypeScript", "NestJS", "PostgreSQL", "MongoDB", "Docker", "AWS"],
    whySoftvarse: [
      "100% source code and intellectual property ownership under written agreement",
      "NDA signed prior to detailed discovery discussions",
      "Transparent milestone-based or dedicated engineering engagement models",
      "Direct collaboration with engineers serving India and international time zones",
    ],
    faqs: [
      {
        question: "How long does a custom software project typically take?",
        answer:
          "Focused MVPs and internal tools usually take 4 to 8 weeks, while larger multi-role platforms or enterprise systems take 3 to 6 months depending on scope and third-party integrations.",
      },
      {
        question: "Do we own the source code after completion?",
        answer:
          "Yes. Upon fulfilling milestone terms, you receive complete ownership of the source code repository, database schemas, design assets, and deployment documentation.",
      },
      {
        question: "Can you integrate with our existing tools and databases?",
        answer:
          "Yes. We build REST APIs, webhooks, and data pipelines to connect with existing ERPs, payment providers, accounting platforms, and legacy SQL or NoSQL databases.",
      },
    ],
    relatedSlugs: ["saas-development", "web-application-development", "crm-and-erp-development"],
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    shortTitle: "SaaS Platforms",
    seoTitle: "SaaS Product Development Company | Multi-Tenant Apps",
    metaDescription:
      "Build scalable multi-tenant SaaS platforms with subscription billing, role-based access, analytics, and cloud architecture for India and global markets.",
    heroBadge: "Cloud Products",
    h1: "SaaS Platform Development Services",
    lead:
      "Launch and scale multi-tenant cloud software with secure tenant isolation, subscription billing, user management, and performance-focused architecture.",
    overviewTitle: "From SaaS Concept to Production-Ready Cloud Product",
    overviewParagraphs: [
      "Building a subscription software product requires more than clean screens. Tenant data isolation, billing webhooks, plan entitlements, onboarding flows, and observability all affect reliability and retention.",
      "Softvarse Solutions partners with SaaS founders and product teams in India and globally to engineer platforms using Next.js, Node.js, PostgreSQL, and cloud infrastructure designed to grow alongside your customer base.",
    ],
    deliverables: [
      {
        title: "Multi-Tenant Architecture",
        description:
          "Strict tenant data isolation, organization workspaces, invitations, and granular role-based permissions.",
      },
      {
        title: "Subscription Billing & Plans",
        description:
          "Recurring billing, trials, upgrades, invoices, and webhook handling with Stripe or Razorpay.",
      },
      {
        title: "Customer & Admin Portals",
        description:
          "Self-serve user settings, usage metrics, feature flags, and internal operations dashboards.",
      },
      {
        title: "Cloud Infrastructure & CI/CD",
        description:
          "Containerized deployments, staging environments, backups, and performance monitoring.",
      },
    ],
    useCases: [
      {
        title: "B2B Workflow SaaS",
        detail: "Team collaboration, approval flows, client portals, and industry-specific management tools.",
      },
      {
        title: "Vertical SaaS Platforms",
        detail: "Specialized software tailored for healthcare, logistics, real estate, education, or retail.",
      },
      {
        title: "SaaS MVP to V2 Rebuilds",
        detail: "Taking validated prototypes and hardening architecture for enterprise customers.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "Redis", "Stripe", "Razorpay", "AWS"],
    whySoftvarse: [
      "Security-first multi-tenant access controls and OAuth2/JWT authentication",
      "Support for both domestic (INR/Razorpay) and global (Stripe) subscription flows",
      "Fast iterative sprints so you can ship improvements based on user feedback",
      "Clean, documented repositories your in-house team can easily extend later",
    ],
    faqs: [
      {
        question: "Can you build both the SaaS MVP and scale it long-term?",
        answer:
          "Yes. Many teams start with a Fixed Price MVP to validate demand, then transition to a Dedicated Team or Time & Material retainer for continuous feature delivery.",
      },
      {
        question: "Which payment gateways do you integrate for SaaS billing?",
        answer:
          "We commonly integrate Stripe for international recurring billing and Razorpay for Indian INR subscriptions, including webhook-synced entitlements and invoice generation.",
      },
      {
        question: "How do you isolate customer data in a multi-tenant app?",
        answer:
          "Depending on compliance and scale requirements, we implement strict tenant-scoped relational queries, PostgreSQL row-level security, or isolated database-per-tenant setups.",
      },
    ],
    relatedSlugs: ["custom-software-development", "ui-ux-design", "ai-development-and-automation"],
  },
  {
    slug: "web-application-development",
    name: "Web Application Development",
    shortTitle: "Web Applications",
    seoTitle: "Web Application Development Company | Next.js & React",
    metaDescription:
      "Fast, SEO-friendly web application development using Next.js, React, Node.js, and TypeScript. Built for Core Web Vitals, accessibility, and conversion.",
    heroBadge: "Modern Web Engineering",
    h1: "Web Application Development Services",
    lead:
      "We engineer responsive, accessible, and fast web applications with Next.js, React, and Node.js—optimized for search visibility and smooth user experience.",
    overviewTitle: "High-Performance Web Apps Built for Real Users",
    overviewParagraphs: [
      "Modern customers expect instant page loads, crisp mobile usability, and reliable interactions on every device. Slow, bloated web applications cost both search rankings and enquiries.",
      "Softvarse Solutions builds dynamic portals, customer-facing web platforms, booking engines, and headless CMS sites with clean TypeScript code, semantic HTML, and strong Core Web Vitals from day one.",
    ],
    deliverables: [
      {
        title: "Frontend Engineering (React & Next.js)",
        description:
          "Server-rendered and statically generated pages with responsive layouts and accessible UI components.",
      },
      {
        title: "Backend APIs & Databases",
        description:
          "Typed REST/GraphQL APIs, authentication, caching layers, and reliable relational or document storage.",
      },
      {
        title: "Technical SEO & Performance",
        description:
          "Optimized images, semantic markup, structured data, clean sitemaps, and Core Web Vitals tuning.",
      },
      {
        title: "Headless CMS & Admin Tools",
        description:
          "Easy content publishing workflows, role permissions, search, and filtering capabilities.",
      },
    ],
    useCases: [
      {
        title: "Customer & Partner Portals",
        detail: "Self-serve accounts, document uploads, ticketing, order tracking, and reporting interfaces.",
      },
      {
        title: "Marketing & Lead-Generation Sites",
        detail: "Fast, conversion-focused Next.js websites built to rank organically and capture qualified leads.",
      },
      {
        title: "Interactive Booking & Listing Apps",
        detail: "Real-time availability, filtering, maps integration, and online payments.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "MongoDB", "Docker"],
    whySoftvarse: [
      "Performance-first engineering targeting strong mobile and desktop Core Web Vitals",
      "WCAG-conscious semantic HTML, keyboard navigation, and responsive design",
      "Clean Next.js App Router architecture with proper metadata and structured data",
      "Predictable sprint communication and thorough cross-browser QA testing",
    ],
    faqs: [
      {
        question: "Why do you recommend Next.js and React for web applications?",
        answer:
          "Next.js combines fast server-side rendering and static generation for SEO with rich client interactivity, image optimization, and strong developer maintainability.",
      },
      {
        question: "Will our web application work smoothly on mobile devices?",
        answer:
          "Yes. We design mobile-first responsive layouts and test across common phone, tablet, and desktop viewport sizes before launch.",
      },
      {
        question: "Can you optimize an existing slow Next.js or React website?",
        answer:
          "Yes. We audit LCP, unused JavaScript, render-blocking assets, images, animations, and technical SEO to deliver measurable speed and usability improvements.",
      },
    ],
    relatedSlugs: ["custom-software-development", "ecommerce-development", "ui-ux-design"],
  },
  {
    slug: "mobile-app-development",
    name: "Mobile App Development",
    shortTitle: "Mobile Apps",
    seoTitle: "Mobile App Development & PWA Services | India",
    metaDescription:
      "Build responsive mobile-first applications and Progressive Web Apps (PWAs) with offline support, push notifications, and fast cross-platform UX.",
    heroBadge: "Mobile-First Experiences",
    h1: "Mobile App & Progressive Web App Development",
    lead:
      "Reach users across Android, iOS, and mobile browsers with fast, reliable, mobile-first applications and installable Progressive Web Apps.",
    overviewTitle: "Consistent Experiences Across Every Screen",
    overviewParagraphs: [
      "For many businesses in India and international markets, mobile devices drive the majority of traffic, bookings, and customer interactions. Delivering a sluggish desktop-shrunk experience directly hurts engagement.",
      "Softvarse Solutions builds mobile-first web apps, cross-platform experiences, and Progressive Web Apps (PWAs) backed by secure cloud APIs—giving you rapid time to market and unified maintenance.",
    ],
    deliverables: [
      {
        title: "Mobile-First UI & Interaction Design",
        description:
          "Touch-friendly navigation, clear typography, thumb-zone actions, and adaptive layouts.",
      },
      {
        title: "Progressive Web Apps (PWA)",
        description:
          "Installable web apps with service worker caching, offline fallback screens, and fast repeat loads.",
      },
      {
        title: "Backend APIs & Push Notifications",
        description:
          "Secure REST APIs, authentication, real-time status updates, and notification workflows.",
      },
      {
        title: "Testing on Real Viewport Profiles",
        description:
          "Responsive, overflow, performance, and usability checks across small and large mobile screens.",
      },
    ],
    useCases: [
      {
        title: "Customer Booking & Ordering Apps",
        detail: "Fast mobile flows for healthcare appointments, retail orders, and service scheduling.",
      },
      {
        title: "Field Operations & Tracking Tools",
        detail: "Mobile-friendly portals for delivery teams, technicians, and on-site inspections.",
      },
      {
        title: "Mobile Companion Apps for SaaS",
        detail: "Streamlined mobile dashboards giving customers key alerts and approvals on the go.",
      },
    ],
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "REST APIs", "Firebase", "PostgreSQL", "AWS"],
    whySoftvarse: [
      "Single shared backend architecture keeping web and mobile data synchronized",
      "Focused attention on low-bandwidth and mid-range mobile device performance",
      "Accessible touch targets, readable contrast, and clean mobile navigation",
      "Clear roadmap from initial mobile-first MVP to broader feature expansion",
    ],
    faqs: [
      {
        question: "Should we build a Progressive Web App (PWA) or a native app?",
        answer:
          "A PWA is often the fastest and most cost-effective choice for content, commerce, portals, and booking apps because it works across devices with one codebase and no app store friction. Native or cross-platform wrappers are recommended when deep OS hardware access is required.",
      },
      {
        question: "Can the mobile experience share our existing website backend?",
        answer:
          "Yes. We design clean REST APIs and authentication layers that serve both your web platform and mobile users from the same source of truth.",
      },
      {
        question: "How do you optimize mobile apps for slower networks?",
        answer:
          "We minimize JavaScript payloads, compress images to WebP/AVIF, cache static assets efficiently, and keep initial render paths lightweight.",
      },
    ],
    relatedSlugs: ["web-application-development", "ecommerce-development", "ui-ux-design"],
  },
  {
    slug: "ai-development-and-automation",
    name: "AI Development and Automation",
    shortTitle: "AI & Automation",
    seoTitle: "AI Development & Workflow Automation Services",
    metaDescription:
      "Practical AI development, LLM integrations, RAG knowledge search, and workflow automation to reduce manual tasks and streamline business operations.",
    heroBadge: "Applied AI & Automation",
    h1: "AI Development and Automation Services",
    lead:
      "Turn repetitive operational work into reliable automated workflows using custom LLM integrations, RAG knowledge search, and practical AI agents.",
    overviewTitle: "Practical AI Built for Measurable Operational Value",
    overviewParagraphs: [
      "AI creates the most impact when integrated cleanly into the tools your team already uses—answering support questions from approved docs, summarizing inbound requests, routing leads, or automating back-office data processing.",
      "Softvarse Solutions focuses on secure, production-ready AI features with proper guardrails, human-in-the-loop review, server-side API key protection, and clear fallbacks.",
    ],
    deliverables: [
      {
        title: "LLM & API Integrations",
        description:
          "Secure server-side integration of modern language models into your web apps, CRMs, and support portals.",
      },
      {
        title: "RAG & Internal Knowledge Search",
        description:
          "Document ingestion, retrieval pipelines, and grounded Q&A restricted to your verified business content.",
      },
      {
        title: "Workflow & Process Automation",
        description:
          "Automated lead triage, email/ticket drafting, document extraction, and cross-system webhook sync.",
      },
      {
        title: "Safety, Evaluation & Controls",
        description:
          "Input validation, rate limiting, access controls, and monitoring to keep automated actions trustworthy.",
      },
    ],
    useCases: [
      {
        title: "Customer Support Assistants",
        detail: "Answering common policy, onboarding, and product questions grounded in your help docs.",
      },
      {
        title: "Document & Form Processing",
        detail: "Extracting structured fields from invoices, resumes, or inquiry forms to cut manual entry.",
      },
      {
        title: "Internal Team Productivity Tools",
        detail: "Smart search across SOPs, call notes, and project records with role-based permissions.",
      },
    ],
    techStack: ["Node.js", "TypeScript", "Python", "Next.js", "PostgreSQL", "Redis", "REST APIs", "Docker"],
    whySoftvarse: [
      "Zero hype—we scope automations around genuine bottlenecks and clear workflows",
      "Strict server-side key management and role-aware data retrieval",
      "Designed to plug directly into your existing CRM, ERP, or custom web platform",
      "Transparent cost awareness covering token usage, caching, and latency",
    ],
    faqs: [
      {
        question: "How do you keep our company data private with AI features?",
        answer:
          "We keep all API calls server-side, apply role-based access checks before retrieving documents, avoid exposing keys to clients, and review provider data-retention policies with you before launch.",
      },
      {
        question: "Can AI automation connect to our existing CRM or ERP?",
        answer:
          "Yes. Through APIs and webhooks, automated workflows can read tickets, classify leads, create draft responses, and sync updates directly inside your existing software.",
      },
      {
        question: "Do we need a large AI dataset to get started?",
        answer:
          "No. Most business automations and RAG knowledge assistants work effectively using your existing documentation, FAQs, and structured operational records.",
      },
    ],
    relatedSlugs: ["custom-software-development", "crm-and-erp-development", "saas-development"],
  },
  {
    slug: "crm-and-erp-development",
    name: "CRM and ERP Development",
    shortTitle: "CRM & ERP",
    seoTitle: "Custom CRM & ERP Development Company in India",
    metaDescription:
      "Tailored CRM and ERP software for sales pipelines, inventory, billing, HR, and real-time reporting. Role-based access and full data ownership.",
    heroBadge: "Enterprise Systems",
    h1: "Custom CRM and ERP Development Services",
    lead:
      "Unify sales pipelines, inventory, invoicing, team permissions, and operational reporting inside a secure platform built around your exact business rules.",
    overviewTitle: "Replace Spreadsheets and Disconnected Tools",
    overviewParagraphs: [
      "As growing businesses scale beyond spreadsheets, teams lose hours reconciling mismatched data across billing apps, sales trackers, and inventory sheets. Rigid enterprise suites often require expensive per-seat licenses for features you never use.",
      "Softvarse Solutions builds tailored CRM and ERP systems with clean role-based access, automated notifications, audit trails, and real-time dashboards—without recurring per-seat vendor lock-in.",
    ],
    deliverables: [
      {
        title: "Custom CRM & Lead Pipelines",
        description:
          "Lead capture, deal stages, follow-up reminders, activity logs, and communication history.",
      },
      {
        title: "ERP Operations Modules",
        description:
          "Inventory management, vendor tracking, purchase orders, invoicing, and HR/attendance workflows.",
      },
      {
        title: "Role-Based Access & Audit Logs",
        description:
          "Granular permissions by department or branch with tracked approval histories and change logs.",
      },
      {
        title: "Executive Dashboards & Exports",
        description:
          "Operational KPIs, date-range filtering, CSV/PDF reports, and automated summary alerts.",
      },
    ],
    useCases: [
      {
        title: "Sales & Service Organizations",
        detail: "Managing multi-step lead qualification, quotations, renewals, and support tickets in one place.",
      },
      {
        title: "Manufacturing & Distribution",
        detail: "Tracking stock levels, raw materials, batch workflows, dispatch, and GST-ready invoicing.",
      },
      {
        title: "Healthcare & Clinic Management",
        detail: "Patient scheduling, staff assignments, billing records, and secure role-based access.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "Express.js", "Docker", "AWS"],
    whySoftvarse: [
      "Built to mirror your actual approval flows rather than forcing generic templates",
      "No per-user licensing fees—you own the deployed platform and your data",
      "Phased rollout options so teams can adopt modules smoothly with minimal disruption",
      "Clean data migration support from spreadsheets or legacy systems",
    ],
    faqs: [
      {
        question: "Can we migrate our existing Excel or legacy CRM data?",
        answer:
          "Yes. We map, clean, validate, and import historical contacts, orders, and operational records from spreadsheets or exportable databases during rollout.",
      },
      {
        question: "Is custom ERP more economical than licensed SaaS for growing teams?",
        answer:
          "For teams with unique workflows or high seat counts, owning a focused custom platform eliminates recurring per-user fees and workarounds while giving full control over future features.",
      },
      {
        question: "Can different branches or roles see only their own data?",
        answer:
          "Yes. Every system we build supports granular role-based access control so admins, managers, sales reps, and finance staff only view and edit authorized records.",
      },
    ],
    relatedSlugs: ["custom-software-development", "saas-development", "ai-development-and-automation"],
  },
  {
    slug: "ecommerce-development",
    name: "E-commerce Development",
    shortTitle: "E-commerce",
    seoTitle: "Custom E-commerce Development Company | Fast Storefronts",
    metaDescription:
      "High-speed custom e-commerce storefronts and B2B/B2C marketplaces with secure checkout, inventory sync, SEO schema, and mobile-first UX.",
    heroBadge: "Digital Commerce",
    h1: "E-commerce Development Services",
    lead:
      "Build fast, mobile-first online stores and multi-vendor marketplaces engineered for clean product discovery, reliable checkout, and organic search traffic.",
    overviewTitle: "Storefronts Engineered for Speed and Conversions",
    overviewParagraphs: [
      "Every extra second of mobile load time adds friction to product browsing and checkout. Heavy themes and bloated plugins slow storefronts down and hurt both Google rankings and completed orders.",
      "Softvarse Solutions creates custom e-commerce platforms and B2B ordering portals with Next.js performance, structured product metadata, inventory synchronization, and secure payment integrations tailored for Indian and global shoppers.",
    ],
    deliverables: [
      {
        title: "Custom Storefronts & Catalogs",
        description:
          "Fast category filtering, search, variant selection, responsive product galleries, and wishlist flows.",
      },
      {
        title: "Checkout & Payment Integration",
        description:
          "Secure order flows integrating Stripe, Razorpay, taxes, coupons, and automated order emails.",
      },
      {
        title: "Inventory & Order Management",
        description:
          "Real-time stock tracking, SKU management, fulfillment statuses, and admin order dashboards.",
      },
      {
        title: "E-commerce Technical SEO",
        description:
          "Clean URL structures, optimized WebP/AVIF product imagery, canonical tags, and fast mobile pages.",
      },
    ],
    useCases: [
      {
        title: "Direct-to-Consumer (D2C) Brands",
        detail: "Distinctive, fast custom storefronts designed around mobile shoppers and brand identity.",
      },
      {
        title: "B2B Wholesale Portals",
        detail: "Tiered pricing, bulk ordering, GST invoicing, quote requests, and customer credit tracking.",
      },
      {
        title: "Multi-Vendor Marketplaces",
        detail: "Vendor onboarding, commission rules, split payouts, and centralized moderation tools.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Node.js", "PostgreSQL", "Redis", "Stripe", "Razorpay"],
    whySoftvarse: [
      "Lightweight storefront architecture optimized for mobile Core Web Vitals",
      "Support for domestic and international payments, currencies, and tax rules",
      "Seamless connection with internal inventory, shipping, or ERP workflows",
      "Clean checkout UX minimizing steps and mobile form friction",
    ],
    faqs: [
      {
        question: "Which payment gateways do you support for e-commerce?",
        answer:
          "We integrate Stripe for international cards and wallets as well as Razorpay and standard payment options for Indian customers, with verified server-side webhook handling.",
      },
      {
        question: "Can you build B2B ordering features like bulk quotes and GST invoices?",
        answer:
          "Yes. We regularly engineer wholesale catalogs, tiered customer pricing, minimum order quantities, approval flows, and downloadable invoice generation.",
      },
      {
        question: "How do you keep product pages fast with lots of images?",
        answer:
          "We use Next.js Image optimization with WebP/AVIF delivery, proper responsive sizes, lazy loading for below-the-fold images, and clean CDN-friendly caching headers.",
      },
    ],
    relatedSlugs: ["web-application-development", "mobile-app-development", "ui-ux-design"],
  },
  {
    slug: "ui-ux-design",
    name: "UI/UX Design",
    shortTitle: "UI/UX Design",
    seoTitle: "UI/UX Design Services | Accessible Product Interfaces",
    metaDescription:
      "User-centered UI/UX design, wireframing, Figma prototypes, and scalable design systems crafted for usability, accessibility, and higher conversions.",
    heroBadge: "Product Design",
    h1: "UI/UX & Product Design Services",
    lead:
      "Create clear, intuitive, and accessible digital interfaces that help users accomplish their goals quickly—and turn more visitors into enquiries.",
    overviewTitle: "Design Systems That Look Sharp and Convert",
    overviewParagraphs: [
      "Great interface design balances visual polish with clarity. Confusing navigation, weak text contrast, cluttered forms, and inconsistent mobile layouts quietly drain user trust and conversions.",
      "Softvarse Solutions designs responsive Figma prototypes, user journeys, and reusable component design systems built with accessibility, readable typography, and seamless engineering handoff in mind.",
    ],
    deliverables: [
      {
        title: "UX Research & Information Architecture",
        description:
          "User flows, sitemaps, task prioritization, and conversion-focused page hierarchy.",
      },
      {
        title: "Interactive Wireframes & Prototypes",
        description:
          "Clickable Figma prototypes for desktop and mobile so stakeholders can validate flows early.",
      },
      {
        title: "UI Design & Component Systems",
        description:
          "Cohesive typography, spacing, color tokens, states, and reusable UI components.",
      },
      {
        title: "Accessibility & UX Audits",
        description:
          "WCAG contrast reviews, heading hierarchy, form usability, and mobile ergonomics improvements.",
      },
    ],
    useCases: [
      {
        title: "New SaaS & App Interfaces",
        detail: "Designing onboarding, dashboards, settings, and core workflows before development begins.",
      },
      {
        title: "Website Conversion Audits",
        detail: "Refining hero messaging, CTAs, trust signals, and contact forms to improve lead quality.",
      },
      {
        title: "Design System Standardization",
        detail: "Unifying fragmented screens into one scalable component library for faster shipping.",
      },
    ],
    techStack: ["Figma", "Design Systems", "Tailwind CSS", "Component Tokens", "WCAG Accessibility", "Prototyping"],
    whySoftvarse: [
      "Close collaboration between designers and Next.js engineers—what you approve is what ships",
      "Accessibility baked in: contrast ratios, focus states, readable sizing, and clear labels",
      "Mobile-first layouts engineered to prevent overflow and tap-target friction",
      "Clean, organized Figma files with documented states and responsive breakpoints",
    ],
    faqs: [
      {
        question: "Do you handle both UI/UX design and frontend development?",
        answer:
          "Yes. You can engage us purely for UI/UX design and prototyping, or seamlessly transition from approved Figma designs straight into Next.js and React development.",
      },
      {
        question: "Can you improve our existing website UX without a full redesign?",
        answer:
          "Yes. We frequently audit live websites to sharpen hierarchy, CTA clarity, mobile ergonomics, contrast, and form usability while preserving your existing brand identity.",
      },
      {
        question: "Do your designs cover mobile and tablet viewports?",
        answer:
          "Yes. Every key screen and component state is designed responsively across mobile, tablet, and desktop breakpoints.",
      },
    ],
    relatedSlugs: ["web-application-development", "saas-development", "ecommerce-development"],
  },
];

export function getServiceBySlug(slug: string): ServiceDefinition | undefined {
  return SERVICE_PAGES.find((s) => s.slug === slug);
}
