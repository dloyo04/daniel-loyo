import type { SocialLink } from "@/features/portfolio/domain/portfolio.types";
import type { ConsoleTabId } from "../console/console.types";
import type { DiagramNodeId } from "../heroSection/wiringDiagram.data";

/** Stack nodes that carry console copy (every diagram node except the terminal). */
export type StackNodeId = Exclude<DiagramNodeId, "terminal">;

/** Translatable part of a stack node's console record; tags stay proper nouns in `console.content.ts`. */
export interface StackNodeCopy {
  title: string;
  meta: string[];
  body: string[];
}

/**
 * Spanish UI dictionary: the source of every UI string on the page. The
 * English dictionary is type-checked against this shape. Templates use
 * `{name}` placeholders, filled with `formatMessage`, so every value stays a
 * plain string that server components can hand to client components.
 *
 * Stack copy comes from the owner-confirmed positioning and CV in PRODUCT.md;
 * facts still pending from the owner (Intelix role, figures, WAR deployments)
 * are left out on purpose rather than paraphrased.
 */
export const es = {
  meta: {
    title: "Daniel Loyo · Desarrollador Full Stack",
    description: "Portafolio de Daniel Loyo, desarrollador full stack: experiencia, proyectos y contacto.",
    ogTitle: "Daniel Loyo · Desarrollador Full Stack",
    ogDescription: "Explora mis proyectos y mi experiencia como desarrollador full stack.",
    siteName: "Portafolio de Daniel Loyo",
    ogLocale: "es_VE",
  },
  common: {
    /** Appended, visually hidden, to links that open in a new tab. */
    newTab: " (se abre en una pestaña nueva)",
    technologies: "Tecnologías",
    platforms: {
      GitHub: "GitHub",
      LinkedIn: "LinkedIn",
      Email: "Correo",
      Curriculum: "CV.PDF",
    } satisfies Record<SocialLink["platform"], string>,
  },
  nav: {
    label: "Principal",
    contact: "Contacto",
    languageLabel: "Idioma",
  },
  hero: {
    contact: "Contacto",
    cv: "CV.PDF",
  },
  diagram: {
    description:
      "Esquema del stack completo: Web · Front y Móvil, con Kotlin, alimentan la API · AWS, con Go y Python; la API conecta con Datos, Datos con ERP · SAP, y el circuito termina en contacto.",
    nodes: {
      web: "WEB · FRONT",
      mobile: "MÓVIL",
      api: "API · AWS",
      data: "DATOS",
      erp: "ERP · SAP",
      kotlin: "KOTLIN",
      go: "GO",
      python: "PYTHON",
      terminal: "CONTACTO",
    } satisfies Record<DiagramNodeId, string>,
  },
  sequence: {
    title: "Circuito",
    /** Label of step 00, the profile. */
    intro: "Perfil",
    previous: "Paso anterior",
    next: "Paso siguiente",
    /** Accessible name of a diagram node that jumps to a step. */
    goToStep: "Ir al paso {number}: {label}",
    layers: "Capas:",
  },
  console: {
    label: "Consola de Daniel Loyo",
    tablistLabel: "Secciones de la consola",
    tabs: {
      perfil: "Perfil",
      stack: "Stack",
      log: "Log",
      proyectos: "Proyectos",
      contacto: "Contacto",
    } satisfies Record<ConsoleTabId, string>,
    boot: [
      "DL-84 · Sistema de consola",
      "Memoria ............ OK",
      "Enlace al esquema .. OK",
      "Cargando perfil .... OK",
      "Listo",
    ],
    skipBoot: "Saltar arranque",
    empty: "Sin registros.",
    /** Pager of a record longer than the screen. */
    more: "Más",
    restart: "Inicio",
    pageLabel: "Página {current} de {total}",
    repository: "Repositorio",
    visitSite: "Ver sitio",
    contact: {
      title: "Canales abiertos",
      meta: ["Fin del circuito"],
      body: ["Escríbeme para una entrevista o un proyecto."],
    },
    stack: {
      web: {
        title: "Web · Front",
        meta: ["MOD-01 · Capa de interfaz", "Ref: Tiendas Daka · Mercadito"],
        body: ["Dashboards de administración con Vue.js.", "Sitios con Next.js y React."],
      },
      mobile: {
        title: "Móvil",
        meta: ["MOD-02 · Capa cliente", "Ref: RaffleApp"],
        body: [
          "Apps para iPhone (iOS) y apps multiplataforma con Kotlin.",
          "App móvil en Flutter conectada a la API de RaffleApp.",
        ],
      },
      api: {
        title: "API · AWS",
        meta: ["MOD-03 · Capa de servicios"],
        body: [
          "Microservicios en AWS con JavaScript/TypeScript, Go y Python, y sus despliegues en AWS.",
          "APIs REST con NestJS: dueño único de la API y la lógica de negocio en Tiendas Daka.",
        ],
      },
      data: {
        title: "Datos",
        meta: ["MOD-04 · Capa de datos", "Ref: Tiendas Daka · RaffleApp"],
        body: [
          "Administración de bases de datos relacionales, procedimientos almacenados y despliegues de bases de datos.",
          "Modelado con TypeORM y Prisma sobre PostgreSQL.",
        ],
      },
      erp: {
        title: "ERP · SAP",
        meta: ["MOD-05 · Capa empresarial", "Ref: Tiendas Daka"],
        body: ["Desarrollo sobre los ERP Softland y SAP.", "Sincronización de facturas y pagos con SAP."],
      },
      kotlin: {
        title: "Kotlin",
        meta: ["SUB-01 · Lenguaje · Móvil"],
        body: ["Apps móviles multiplataforma con Kotlin."],
      },
      go: {
        title: "Go",
        meta: ["SUB-02 · Lenguaje · API"],
        body: ["Microservicios en AWS escritos en Go."],
      },
      python: {
        title: "Python",
        meta: ["SUB-03 · Lenguaje · API"],
        body: ["Microservicios en AWS escritos en Python."],
      },
    } satisfies Record<StackNodeId, StackNodeCopy>,
  },
  contact: {
    title: "Contacto",
    intro: "Escríbeme para una entrevista o un proyecto.",
    downloadCv: "Descargar CV",
    form: {
      email: "Tu correo",
      message: "Mensaje",
      submit: "Enviar mensaje",
      cancel: "Cancelar",
      sentTitle: "Mensaje enviado",
      sentDescription: "Gracias por contactarme. Te responderé pronto.",
      errorTitle: "Error al enviar",
    },
  },
  footer: {
    linksLabel: "Redes",
  },
};
