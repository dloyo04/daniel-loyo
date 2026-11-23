import type { Dictionary } from "./index";

/** English UI dictionary, checked key for key against the Spanish one. Proper nouns stay as they are. */
export const en: Dictionary = {
  meta: {
    title: "Daniel Loyo · Full Stack Developer",
    description: "Portfolio of Daniel Loyo, full stack developer: experience, projects and contact.",
    ogTitle: "Daniel Loyo · Full Stack Developer",
    ogDescription: "Explore my projects and my experience as a full stack developer.",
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
  },
  hero: {
    contact: "Contact",
    cv: "CV.PDF",
  },
  diagram: {
    description:
      "Full stack schematic: Web · Front and Mobile, with Kotlin, feed API · AWS, with Go and Python; the API connects to Data, Data to ERP · SAP, and the circuit ends at contact.",
    nodes: {
      web: "WEB · FRONT",
      mobile: "MOBILE",
      api: "API · AWS",
      data: "DATA",
      erp: "ERP · SAP",
      kotlin: "KOTLIN",
      go: "GO",
      python: "PYTHON",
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
        meta: ["MOD-01 · Interface layer", "Ref: Tiendas Daka · Mercadito"],
        body: ["Admin dashboards with Vue.js.", "Sites with Next.js and React."],
      },
      mobile: {
        title: "Mobile",
        meta: ["MOD-02 · Client layer", "Ref: RaffleApp"],
        body: [
          "iPhone (iOS) apps and cross-platform apps with Kotlin.",
          "Flutter mobile app connected to the RaffleApp API.",
        ],
      },
      api: {
        title: "API · AWS",
        meta: ["MOD-03 · Services layer"],
        body: [
          "AWS microservices in JavaScript/TypeScript, Go and Python, and their AWS deployments.",
          "REST APIs with NestJS: sole owner of the API and the business logic at Tiendas Daka.",
        ],
      },
      data: {
        title: "Data",
        meta: ["MOD-04 · Data layer", "Ref: Tiendas Daka · RaffleApp"],
        body: [
          "Relational database administration, stored procedures and database deployments.",
          "Modeling with TypeORM and Prisma on PostgreSQL.",
        ],
      },
      erp: {
        title: "ERP · SAP",
        meta: ["MOD-05 · Enterprise layer", "Ref: Tiendas Daka"],
        body: ["Development on the Softland and SAP ERPs.", "Invoice and payment synchronization with SAP."],
      },
      kotlin: {
        title: "Kotlin",
        meta: ["SUB-01 · Language · Mobile"],
        body: ["Cross-platform mobile apps with Kotlin."],
      },
      go: {
        title: "Go",
        meta: ["SUB-02 · Language · API"],
        body: ["AWS microservices written in Go."],
      },
      python: {
        title: "Python",
        meta: ["SUB-03 · Language · API"],
        body: ["AWS microservices written in Python."],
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
