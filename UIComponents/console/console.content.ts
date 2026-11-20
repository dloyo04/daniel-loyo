import type { Bio, Presentation, Project, SocialLink, WorkExperience } from "@/features";
import type { DiagramNodeId } from "../heroSection/wiringDiagram.data";
import { projectNodeId, roleNodeId, type ConsoleContent, type ConsoleEntry, type ConsoleLink } from "./console.types";

/**
 * Console copy for the stack layers of the wiring diagram. Every statement
 * comes from the owner-confirmed positioning and CV in PRODUCT.md; facts still
 * pending from the owner (Intelix role, figures, WAR deployments) are left out
 * on purpose rather than paraphrased.
 */
const stackNodes: Record<Exclude<DiagramNodeId, "terminal">, ConsoleEntry> = {
  mobile: {
    id: "mobile",
    title: "Móvil",
    meta: ["MOD-01 · Capa cliente", "Ref: RaffleApp"],
    body: [
      "Apps para iPhone (iOS) y apps multiplataforma con Kotlin.",
      "App móvil en Flutter conectada a la API de RaffleApp.",
    ],
    tags: ["iOS", "Kotlin", "Flutter", "Dart"],
  },
  api: {
    id: "api",
    title: "API · AWS",
    meta: ["MOD-02 · Capa de servicios", "Ref: Tiendas Daka"],
    body: [
      "Microservicios en AWS con JavaScript/TypeScript, Go y Python, y sus despliegues en AWS.",
      "APIs REST con NestJS: dueño único de la API y la lógica de negocio en Tiendas Daka.",
    ],
    tags: ["AWS", "NestJS", "TypeScript", "Go", "Python"],
  },
  data: {
    id: "data",
    title: "Datos",
    meta: ["MOD-03 · Capa de datos", "Ref: Tiendas Daka · RaffleApp"],
    body: [
      "Administración de bases de datos relacionales, procedimientos almacenados y despliegues de bases de datos.",
      "Modelado con TypeORM y Prisma sobre PostgreSQL.",
    ],
    tags: ["SQL", "PostgreSQL", "TypeORM", "Prisma"],
  },
  erp: {
    id: "erp",
    title: "ERP · SAP",
    meta: ["MOD-04 · Capa empresarial", "Ref: Tiendas Daka"],
    body: [
      "Desarrollo sobre los ERP Softland y SAP.",
      "Sincronización de facturas y pagos con SAP.",
    ],
    tags: ["SAP", "Softland"],
  },
  kotlin: {
    id: "kotlin",
    title: "Kotlin",
    meta: ["SUB-01 · Lenguaje · Móvil"],
    body: ["Apps móviles multiplataforma con Kotlin."],
    tags: ["Kotlin"],
  },
  go: {
    id: "go",
    title: "Go",
    meta: ["SUB-02 · Lenguaje · API"],
    body: ["Microservicios en AWS escritos en Go."],
    tags: ["Go", "AWS"],
  },
  python: {
    id: "python",
    title: "Python",
    meta: ["SUB-03 · Lenguaje · API"],
    body: ["Microservicios en AWS escritos en Python."],
    tags: ["Python", "AWS"],
  },
};

const STACK_INDEX: DiagramNodeId[] = ["mobile", "api", "data", "erp"];

const PLATFORM_LABEL: Record<SocialLink["platform"], string> = {
  GitHub: "GitHub",
  LinkedIn: "LinkedIn",
  Email: "Correo",
  Curriculum: "CV.PDF",
};

export interface ConsoleSourceData {
  presentation: Presentation;
  bio: Bio;
  workExperience: WorkExperience[];
  projects: Project[];
  socialLinks: SocialLink[];
  /** Served CV; replaces a CMS curriculum link that has no real URL. */
  cvHref?: string;
}

const tagNames = (tags: { name: string }[]) => tags.map((tag) => tag.name);

const toContactLinks = (socialLinks: SocialLink[], cvHref?: string): ConsoleLink[] =>
  socialLinks
    .map((link): ConsoleLink => {
      const href = link.platform === "Curriculum" && cvHref ? cvHref : link.url;
      return {
        label: PLATFORM_LABEL[link.platform],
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
}: ConsoleSourceData): ConsoleContent => {
  const contact: ConsoleEntry = {
    id: "contacto",
    title: "Canales abiertos",
    meta: ["Fin del circuito"],
    body: ["Escríbeme para una entrevista o un proyecto."],
    links: toContactLinks(socialLinks, cvHref),
  };

  const log = workExperience.map(
    (work): ConsoleEntry => ({
      id: work.id,
      title: `${work.title} · ${work.company}`,
      meta: [work.period],
      body: [work.description],
      tags: tagNames(work.tags),
      links: work.repositoryUrl
        ? [{ label: "Repositorio", href: work.repositoryUrl, external: true }]
        : undefined,
    }),
  );

  const proyectos = projects.map(
    (project): ConsoleEntry => ({
      id: project.id,
      title: project.title,
      meta: [project.period],
      body: [project.description],
      tags: tagNames(project.tags),
      links: [
        { label: "Ver sitio", href: project.projectUrl },
        { label: "Repositorio", href: project.repositoryUrl },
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

  return {
    tabs: {
      perfil: [
        {
          id: "perfil",
          title: presentation.title,
          meta: [presentation.subtitle],
          body: bio.paragraphs,
        },
      ],
      log,
      proyectos,
      contacto: [contact],
    },
    nodes: { ...stackNodes, ...recordNodes, terminal: contact },
    stackIndex: STACK_INDEX,
  };
};
