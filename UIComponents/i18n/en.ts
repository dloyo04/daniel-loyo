import type { Dictionary } from "./index";

/** English UI dictionary, checked key for key against the Spanish one. Proper nouns stay as they are. */
export const en: Dictionary = {
  meta: {
    title: "Daniel Loyo · Full Stack Developer",
    description: "Portfolio of Daniel Loyo, full stack developer: architecture, experience and contact.",
    ogTitle: "Daniel Loyo · Full Stack Developer",
    ogDescription: "Explore my stack and my experience as a full stack developer.",
    siteName: "Daniel Loyo's portfolio",
    ogLocale: "en_US",
  },
  common: {
    newTab: " (opens in a new tab)",
    technologies: "Technologies",
    platforms: {
      GitHub: "GitHub",
      LinkedIn: "LinkedIn",
      Email: "Email",
      Curriculum: "CV.PDF",
    },
  },
  nav: {
    label: "Main",
    contact: "Contact",
    languageLabel: "Language",
    themeLabel: "Toggle theme",
    themeLight: "Light",
    themeDark: "Dark",
  },
  hero: {
    contact: "Contact",
    cv: "CV.PDF",
  },
  diagram: {
    description:
      "Full stack schematic: Web · Front (React.js, Next.js) and Mobile (Kotlin, Ktor, KMP, SQLDelight, SQLite, Offline-First) feed API (Go, Python, JavaScript); API connects to AWS (Lambdas, Glue, S3, Microservices), AWS to Data, Data to ERP (SAP, Softland), and the circuit closes at contact.",
    nodes: {
      web: "WEB · FRONT",
      react: "REACT.JS",
      nextjs: "NEXT.JS",
      mobile: "MOBILE",
      kotlin: "KOTLIN",
      ktor: "KTOR",
      kmp: "KMP",
      sqldelight: "SQLDELIGHT",
      sqlite: "SQLITE",
      offline: "OFFLINE-FIRST",
      api: "API",
      go: "GO",
      python: "PYTHON",
      javascript: "JAVASCRIPT",
      aws: "AWS",
      lambdas: "LAMBDAS",
      glue: "GLUE",
      s3: "S3",
      microservices: "MICROSERVICES",
      data: "DATA",
      erp: "ERP",
      sap: "SAP",
      softland: "SOFTLAND",
      terminal: "CONTACT",
    },
  },
  sequence: {
    title: "Circuit",
    intro: "Profile",
    previous: "Previous step",
    next: "Next step",
    goToStep: "Go to step {number}: {label}",
    layers: "Layers:",
  },
  console: {
    label: "Daniel Loyo's console",
    tablistLabel: "Console sections",
    tabs: {
      perfil: "Profile",
      stack: "Stack",
      log: "Log",
      proyectos: "Projects",
      contacto: "Contact",
    },
    boot: [
      "DL-84 · Console system",
      "Memory ............. OK",
      "Schematic link ..... OK",
      "Loading profile .... OK",
      "Ready",
    ],
    skipBoot: "Skip boot",
    empty: "No records.",
    more: "More",
    restart: "Start",
    pageLabel: "Page {current} of {total}",
    repository: "Repository",
    visitSite: "Visit site",
    contact: {
      title: "Open channels",
      meta: ["End of circuit"],
      body: ["Write to me about an interview or a project."],
    },
    stack: {
      web: {
        title: "Web · Front",
        meta: ["MOD-01 · Interface layer", "Ref: Intelix · Tiendas Daka · Zyncross"],
        body: [
          "Web admin consoles to manage roles, permissions and auditing for enterprise apps, expense and maritime import dashboards in Vue.js, and high-performance SSR E-commerce platforms.",
          "Built with React.js, Next.js, Vue.js, TypeScript and Tailwind CSS.",
        ],
      },
      react: {
        title: "React.js",
        meta: ["SUB-01 · Web · Front"],
        body: [
          "Admin SPAs and internal panels for role/permission management, audit logs and interactive catalogs with modular architecture.",
        ],
      },
      nextjs: {
        title: "Next.js",
        meta: ["SUB-02 · Web · Front"],
        body: [
          "SSR E-commerce platform with authentication and Clean Architecture at Zyncross, alongside modern App Router web applications.",
        ],
      },
      mobile: {
        title: "Mobile",
        meta: ["MOD-02 · Client layer", "Ref: AFV · SmartDataSynchronizer (Intelix)"],
        body: [
          "Field Sales Force Automation (AFV) app used by +100K sales reps (~250K active users): product catalogs, orders, collections, tax withholdings, GPS routes and Bluetooth thermal printing.",
          "Progressive Strangler-Pattern migration of the sync engine from Java 8 to Kotlin Multiplatform (KMP) with Ktor, SQLDelight, SQLite Offline-First and native iOS modules in Swift with Dynamic Island.",
        ],
      },
      kotlin: {
        title: "Kotlin",
        meta: ["SUB-03 · Mobile"],
        body: [
          "Core language modernizing the field-sales app and its synchronization engine using coroutines and strict typing to replace legacy Java 8 code.",
        ],
      },
      ktor: {
        title: "Ktor",
        meta: ["SUB-04 · Mobile · Networking"],
        body: [
          "Cross-platform HTTP bridge with Ktor Client (gzip POST, retries, backup server failover and golden-file contract tests) compatible with existing servlets.",
        ],
      },
      kmp: {
        title: "KMP",
        meta: ["SUB-05 · Mobile · Multiplatform"],
        body: [
          "Kotlin Multiplatform sharing synchronization, transport and local persistence logic across Android, iOS, Desktop and Web from one maintainable core.",
        ],
      },
      sqldelight: {
        title: "SQLDelight",
        meta: ["SUB-06 · Mobile · Local data"],
        body: [
          "Compile-time type-safe SQL queries over local SQLite powering the Offline-First core and Outbox queue in KMP.",
        ],
      },
      sqlite: {
        title: "SQLite",
        meta: ["SUB-07 · Mobile · Embedded DB"],
        body: [
          "Embedded database on every mobile device enabling uninterrupted offline sales and collections in the field with bidirectional server sync.",
        ],
      },
      offline: {
        title: "Offline-First",
        meta: ["SUB-08 · Mobile · Architecture"],
        body: [
          "Resilient architecture with Outbox pattern, idempotent mutations to prevent ERP duplicates, and background sync via Android WorkManager and iOS BGTaskScheduler.",
        ],
      },
      api: {
        title: "API",
        meta: ["MOD-03 · Services layer", "Ref: Intelix · AI Agency · Daka · Zyncross"],
        body: [
          "REST APIs and backend services built with Clean Architecture: expense and import management in NestJS (Tiendas Daka), E-commerce auth (Zyncross), autonomous bots (Google Drive to Threads) and AI sales training workflows (n8n, LLMs, RAG and Qdrant).",
          "Sync services, event-driven alerts and automations written in Go, Python and JavaScript/TypeScript.",
        ],
      },
      go: {
        title: "Go",
        meta: ["SUB-09 · API"],
        body: [
          "Serverless microservices in Go with Clean Architecture, such as the EventBridge-driven replenishment and date-change alert system (handler, worker and scheduler).",
        ],
      },
      python: {
        title: "Python",
        meta: ["SUB-10 · API"],
        body: [
          "Backend services, AWS Lambdas and AWS Glue ETL scripts transforming and syncing catalogs, sales reps and operational records.",
        ],
      },
      javascript: {
        title: "JavaScript",
        meta: ["SUB-11 · API"],
        body: [
          "Node.js, TypeScript and NestJS powering corporate APIs, master-data ETL Lambdas, autonomous publishing bots and automation utilities.",
        ],
      },
      aws: {
        title: "AWS",
        meta: ["MOD-04 · Cloud & infrastructure", "Ref: Intelix Synergy"],
        body: [
          "Serverless and event-driven AWS ecosystem (SAM, EventBridge, Lambda, Glue and S3) deployed per company to feed mobile app databases and trigger operational notifications.",
          "Production ETL pipelines, failed-event auditing and decoupled microservices.",
        ],
      },
      lambdas: {
        title: "Lambdas",
        meta: ["SUB-12 · AWS"],
        body: [
          "AWS Lambda functions deployed via SAM in Node.js, Python and Go for sales-rep/zone ETLs, replenishment alerts and event processing.",
        ],
      },
      glue: {
        title: "Glue",
        meta: ["SUB-13 · AWS"],
        body: [
          "AWS Glue jobs handling bulk extraction, transformation and loading of commercial data between the ERP and operational databases.",
        ],
      },
      s3: {
        title: "S3",
        meta: ["SUB-14 · AWS"],
        body: [
          "Artifact storage, sync file staging, deployments and backing storage for AWS data pipelines.",
        ],
      },
      microservices: {
        title: "Microservices",
        meta: ["SUB-15 · AWS"],
        body: [
          "Decoupled event-driven services (EventBridge + Lambdas) syncing master data, detecting purchase-order changes and notifying commercial teams.",
        ],
      },
      data: {
        title: "Data",
        meta: ["MOD-05 · Data layer", "Ref: Intelix · Tiendas Daka · Zyncross"],
        body: [
          "Relational databases (PostgreSQL, MySQL, SQLite) and vector stores (Qdrant for RAG), sync Stored Procedures, and modeling with TypeORM, Prisma and SQLDelight.",
          "Focused on referential integrity, audit trails, traceability and safe multi-company schema evolution.",
        ],
      },
      erp: {
        title: "ERP",
        meta: ["MOD-06 · Enterprise layer", "Ref: Intelix Synergy · Tiendas Daka"],
        body: [
          "Bidirectional integrations with enterprise ERPs connecting field operations, international purchasing and finance without losing consistency.",
          "Direct experience integrating Softland ERP and SAP ERP in high-volume environments.",
        ],
      },
      sap: {
        title: "SAP",
        meta: ["SUB-16 · ERP"],
        body: [
          "Integration of Tiendas Daka's expense and maritime import platform with SAP ERP to sync advance invoices, payments and logistics data with full traceability.",
        ],
      },
      softland: {
        title: "Softland",
        meta: ["SUB-17 · ERP"],
        body: [
          "Bidirectional synchronization between Softland ERP and the AFV mobile app databases (~250K active users, +500K clients) via Stored Procedures, AWS ETLs and per-company rules.",
        ],
      },
    },
  },
  contact: {
    title: "Contact",
    intro: "Write to me about an interview or a project.",
    downloadCv: "Download CV",
    form: {
      email: "Your email",
      message: "Message",
      submit: "Send message",
      cancel: "Cancel",
      sentTitle: "Message sent",
      sentDescription: "Thank you for getting in touch. I will reply soon.",
      errorTitle: "Could not send",
    },
  },
  footer: {
    linksLabel: "Social links",
  },
};
