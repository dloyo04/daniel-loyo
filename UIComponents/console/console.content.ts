import type { Bio, Presentation, Project, SocialLink, WorkExperience } from "@/features";
import type { DiagramNodeId } from "../heroSection/wiringDiagram.data";
import type { CommonStrings, ConsoleStrings, StackNodeId } from "../i18n";
import { PROFILE_NODE_ID, projectNodeId, roleNodeId, type ConsoleContent, type ConsoleEntry, type ConsoleLink } from "./console.types";

/**
 * Technologies of each stack node: proper nouns, shared by every language.
 * The node's title, readouts and copy come from the UI dictionary.
 */
const STACK_TAGS: Record<StackNodeId, string[]> = {
  web: ["React.js", "Next.js", "Vue.js", "TypeScript", "Tailwind"],
  react: ["React.js", "SPA", "TypeScript"],
  nextjs: ["Next.js", "SSR", "App Router", "TypeScript"],
  mobile: ["Kotlin", "KMP", "Ktor", "SQLDelight", "SQLite", "Swift", "Offline-First"],
  kotlin: ["Kotlin", "Coroutines", "Android", "Multiplatform"],
  ktor: ["Ktor Client", "HTTP/gzip", "Contract Tests"],
  kmp: ["Kotlin Multiplatform", "Android", "iOS", "Desktop", "Web"],
  sqldelight: ["SQLDelight", "Type-Safe SQL", "Outbox"],
  sqlite: ["SQLite", "Local Persistence", "Bidirectional Sync"],
  offline: ["Offline-First", "Outbox", "WorkManager", "BGTaskScheduler"],
  api: ["NestJS", "Go", "Python", "JavaScript", "Clean Architecture"],
  go: ["Go", "Serverless", "Clean Architecture", "EventBridge"],
  python: ["Python", "AWS Glue", "ETLs", "Lambda"],
  javascript: ["JavaScript", "TypeScript", "Node.js", "NestJS"],
  aws: ["AWS Lambda", "AWS Glue", "S3", "SAM", "EventBridge"],
  lambdas: ["AWS Lambda", "SAM", "Node.js", "Python", "Go"],
  glue: ["AWS Glue", "Python", "ETL Pipelines"],
  s3: ["Amazon S3", "Artifacts", "Data Staging"],
  microservices: ["Microservices", "Event-Driven", "Serverless"],
  data: ["PostgreSQL", "MySQL", "SQLite", "Stored Procedures", "TypeORM", "Prisma"],
  erp: ["SAP ERP", "Softland ERP", "Bidirectional Sync"],
  sap: ["SAP ERP", "Invoices", "Logistics", "Payments"],
  softland: ["Softland ERP", "AFV Sync", "Stored Procedures"],
};

const toStackNodes = (copy: ConsoleStrings["stack"]): Record<StackNodeId, ConsoleEntry> => {
  const ids = Object.keys(STACK_TAGS) as StackNodeId[];
  return Object.fromEntries(
    ids.map((id) => [id, { id, ...copy[id], tags: STACK_TAGS[id] } satisfies ConsoleEntry]),
  ) as Record<StackNodeId, ConsoleEntry>;
};

const STACK_INDEX: DiagramNodeId[] = ["web", "mobile", "api", "aws", "data", "erp"];

export interface ConsoleSourceData {
  presentation: Presentation;
  bio: Bio;
  workExperience: WorkExperience[];
  projects: Project[];
  socialLinks: SocialLink[];
  /** Served CV; replaces a CMS curriculum link that has no real URL. */
  cvHref?: string;
  /** Console copy in the page language. */
  strings: ConsoleStrings;
  /** Platform names in the page language. */
  platforms: CommonStrings["platforms"];
}

const tagNames = (tags: { name: string }[]) => tags.map((tag) => tag.name);

const toContactLinks = (
  socialLinks: SocialLink[],
  platforms: CommonStrings["platforms"],
  cvHref?: string,
): ConsoleLink[] =>
  socialLinks
    .map((link): ConsoleLink => {
      const href = link.platform === "Curriculum" && cvHref ? cvHref : link.url;
      return {
        label: platforms[link.platform],
        href,
        detail: link.platform === "Curriculum" ? undefined : link.handle,
        external: /^https?:/.test(href),
      };
    })
    .filter((link) => link.href && link.href !== "#");

/** Maps the CMS content and the stack copy into the console's view model. */
export const buildConsoleContent = ({
  presentation,
  bio,
  workExperience,
  projects,
  socialLinks,
  cvHref,
  strings,
  platforms,
}: ConsoleSourceData): ConsoleContent => {
  const contact: ConsoleEntry = {
    id: "contacto",
    ...strings.contact,
    links: toContactLinks(socialLinks, platforms, cvHref),
  };

  const log = workExperience.map(
    (work): ConsoleEntry => ({
      id: work.id,
      title: `${work.title} · ${work.company}`,
      meta: [work.period],
      body: [work.description],
      screen: work.summary ? [work.summary] : undefined,
      tags: tagNames(work.tags),
      links: work.repositoryUrl
        ? [{ label: strings.repository, href: work.repositoryUrl, external: true }]
        : undefined,
    }),
  );

  const proyectos = projects.map(
    (project): ConsoleEntry => ({
      id: project.id,
      title: project.title,
      meta: [project.period],
      body: [project.description],
      screen: project.summary ? [project.summary] : undefined,
      tags: tagNames(project.tags),
      links: [
        { label: strings.visitSite, href: project.projectUrl },
        { label: strings.repository, href: project.repositoryUrl },
      ]
        .filter((link): link is { label: string; href: string } => Boolean(link.href))
        .map((link): ConsoleLink => ({ ...link, external: true })),
    }),
  );

  // Roles and projects are also addressable one by one, as the sequence's steps.
  const recordNodes = Object.fromEntries([
    ...log.map((entry) => [roleNodeId(entry.id), entry] as const),
    ...proyectos.map((entry) => [projectNodeId(entry.id), entry] as const),
  ]);

  const profile: ConsoleEntry = {
    id: PROFILE_NODE_ID,
    title: presentation.title,
    meta: [presentation.subtitle],
    body: bio.paragraphs,
  };

  return {
    tabs: {
      perfil: [profile],
      log,
      proyectos,
      contacto: [contact],
    },
    nodes: { ...toStackNodes(strings.stack), ...recordNodes, [PROFILE_NODE_ID]: profile, terminal: contact },
    stackIndex: STACK_INDEX,
  };
};
