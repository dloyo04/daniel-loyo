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
    description: "Portafolio de Daniel Loyo, desarrollador full stack: arquitectura, experiencia y contacto.",
    ogTitle: "Daniel Loyo · Desarrollador Full Stack",
    ogDescription: "Explora mi stack y mi experiencia como desarrollador full stack.",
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
    themeLabel: "Cambiar tema",
    themeLight: "Claro",
    themeDark: "Oscuro",
  },
  hero: {
    contact: "Contacto",
    cv: "CV.PDF",
  },
  diagram: {
    description:
      "Esquema del stack completo: Web · Front (React.js, Next.js) y Móvil (Kotlin, Ktor, KMP, SQLDelight, SQLite, Offline-First) alimentan API (Go, Python, JavaScript); API conecta con AWS (Lambdas, Glue, S3, Microservicios), AWS con Datos, Datos con ERP (SAP, Softland), y el circuito cierra en contacto.",
    nodes: {
      web: "WEB · FRONT",
      react: "REACT.JS",
      nextjs: "NEXT.JS",
      mobile: "MÓVIL",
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
      microservices: "MICROSERVICIOS",
      data: "DATOS",
      erp: "ERP",
      sap: "SAP",
      softland: "SOFTLAND",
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
        meta: ["MOD-01 · Capa de interfaz", "Ref: Intelix · Tiendas Daka · Zyncross"],
        body: [
          "Consolas administrativas web para gestionar roles, permisos y auditoría de aplicaciones empresariales, dashboards de control de gastos e importaciones en Vue.js, y plataformas E-commerce SSR de alto rendimiento.",
          "Construidas con React.js, Next.js, Vue.js, TypeScript y Tailwind CSS.",
        ],
      },
      react: {
        title: "React.js",
        meta: ["SUB-01 · Web · Front"],
        body: [
          "SPAs administrativas y paneles internos para gestión de permisos, auditoría y catálogos interactivos con estado predecible y arquitectura modular.",
        ],
      },
      nextjs: {
        title: "Next.js",
        meta: ["SUB-02 · Web · Front"],
        body: [
          "Plataforma E-commerce con renderizado SSR, autenticación y arquitectura limpia en Zyncross, además de aplicaciones web modernas con App Router.",
        ],
      },
      mobile: {
        title: "Móvil",
        meta: ["MOD-02 · Capa cliente", "Ref: AFV · SmartDataSynchronizer (Intelix)"],
        body: [
          "App de Automatización de Fuerza de Ventas (AFV) usada en campo por +100K vendedores (~250K usuarios activos): catálogo, pedidos, cobranzas, retenciones, GPS e impresión térmica Bluetooth.",
          "Migración progresiva (Strangler Pattern) del motor de sincronización desde Java 8 a Kotlin Multiplatform (KMP) con Ktor, SQLDelight, SQLite Offline-First y módulos nativos iOS en Swift con Dynamic Island.",
        ],
      },
      kotlin: {
        title: "Kotlin",
        meta: ["SUB-03 · Móvil"],
        body: [
          "Lenguaje núcleo para la modernización de la app de fuerza de ventas y su motor de sincronización, usando corrutinas y tipos seguros para reemplazar código legacy en Java 8.",
        ],
      },
      ktor: {
        title: "Ktor",
        meta: ["SUB-04 · Móvil · Red"],
        body: [
          "Puente HTTP multiplataforma con Ktor Client (POST gzip, reintentos, failover a servidores de respaldo y pruebas de contrato con golden files) compatible con servlets existentes.",
        ],
      },
      kmp: {
        title: "KMP",
        meta: ["SUB-05 · Móvil · Multiplataforma"],
        body: [
          "Kotlin Multiplatform compartiendo la lógica de sincronización, transporte y persistencia entre Android, iOS, Desktop y Web con un único núcleo mantenible.",
        ],
      },
      sqldelight: {
        title: "SQLDelight",
        meta: ["SUB-06 · Móvil · Datos locales"],
        body: [
          "Consultas SQL tipadas en tiempo de compilación sobre SQLite local para el núcleo Offline-First y cola Outbox en KMP.",
        ],
      },
      sqlite: {
        title: "SQLite",
        meta: ["SUB-07 · Móvil · Base local"],
        body: [
          "Base de datos embebida en cada dispositivo móvil para operar sin conexión en rutas de venta y cobranza, con sincronización bidireccional contra el servidor.",
        ],
      },
      offline: {
        title: "Offline-First",
        meta: ["SUB-08 · Móvil · Arquitectura"],
        body: [
          "Arquitectura resiliente con patrón Outbox, idempotencia para evitar duplicados en ERP y sincronización automática en segundo plano (WorkManager en Android y BGTaskScheduler en iOS).",
        ],
      },
      api: {
        title: "API",
        meta: ["MOD-03 · Capa de servicios", "Ref: Intelix · Agencia IA · Daka · Zyncross"],
        body: [
          "APIs REST y servicios backend con Clean Architecture: control de gastos e importaciones en NestJS (Tiendas Daka), autenticación de E-commerce (Zyncross), bots autónomos (Google Drive a Threads) y flujos de entrenamiento comercial con IA (n8n, LLMs, RAG y Qdrant).",
          "Servicios de sincronización, alertas por eventos y automatizaciones escritos en Go, Python y JavaScript/TypeScript.",
        ],
      },
      go: {
        title: "Go",
        meta: ["SUB-09 · API"],
        body: [
          "Microservicios serverless en Go con arquitectura limpia, como el sistema de alertas de reposición y cambios de fecha vía EventBridge (handler, worker y scheduler).",
        ],
      },
      python: {
        title: "Python",
        meta: ["SUB-10 · API"],
        body: [
          "Servicios backend, Lambdas y scripts ETL en AWS Glue para transformación y sincronización de catálogos, vendedores y datos operativos.",
        ],
      },
      javascript: {
        title: "JavaScript",
        meta: ["SUB-11 · API"],
        body: [
          "Node.js, TypeScript y NestJS para APIs corporativas, Lambdas ETL de maestros comerciales, bots autónomos y utilidades de automatización.",
        ],
      },
      aws: {
        title: "AWS",
        meta: ["MOD-04 · Nube e infraestructura", "Ref: Intelix Synergy"],
        body: [
          "Ecosistema serverless y orientado a eventos en AWS (SAM, EventBridge, Lambda, Glue y S3) desplegado por empresa para alimentar las bases de la app móvil y disparar notificaciones operativas.",
          "Pipelines ETL, monitoreo de eventos fallidos y microservicios desacoplados en producción.",
        ],
      },
      lambdas: {
        title: "Lambdas",
        meta: ["SUB-12 · AWS"],
        body: [
          "Funciones AWS Lambda desplegadas con SAM en Node.js, Python y Go para ETLs de vendedores/zonas, alertas de reposición y procesamiento por eventos.",
        ],
      },
      glue: {
        title: "Glue",
        meta: ["SUB-13 · AWS"],
        body: [
          "Jobs en AWS Glue para extracción, transformación y carga masiva de datos comerciales entre el ERP y las bases operativas.",
        ],
      },
      s3: {
        title: "S3",
        meta: ["SUB-14 · AWS"],
        body: [
          "Almacenamiento de artefactos, staging de archivos de sincronización, despliegues y soporte a pipelines de datos en AWS.",
        ],
      },
      microservices: {
        title: "Microservicios",
        meta: ["SUB-15 · AWS"],
        body: [
          "Servicios desacoplados orientados a eventos (EventBridge + Lambdas) para sincronizar maestros, detectar cambios en órdenes y notificar a equipos comerciales.",
        ],
      },
      data: {
        title: "Datos",
        meta: ["MOD-05 · Capa de datos", "Ref: Intelix · Tiendas Daka · Zyncross"],
        body: [
          "Bases de datos relacionales (PostgreSQL, MySQL, SQLite) y vectoriales (Qdrant para RAG), Stored Procedures de sincronización y modelado con TypeORM, Prisma y SQLDelight.",
          "Enfoque en integridad referencial, trazabilidad, auditoría y migración segura de modelos multi-empresa.",
        ],
      },
      erp: {
        title: "ERP",
        meta: ["MOD-06 · Capa empresarial", "Ref: Intelix Synergy · Tiendas Daka"],
        body: [
          "Integraciones bidireccionales con ERPs corporativos que conectan operaciones en campo, compras internacionales y finanzas sin pérdida de consistencia.",
          "Experiencia directa integrando Softland ERP y SAP ERP en entornos de alto volumen.",
        ],
      },
      sap: {
        title: "SAP",
        meta: ["SUB-16 · ERP"],
        body: [
          "Integración de la plataforma de gastos e importaciones marítimas de Tiendas Daka con SAP ERP para sincronizar facturas de anticipos, pagos y datos logísticos con trazabilidad completa.",
        ],
      },
      softland: {
        title: "Softland",
        meta: ["SUB-17 · ERP"],
        body: [
          "Sincronización bidireccional entre Softland ERP y las bases de la app móvil AFV (~250K usuarios activos, +500K clientes) mediante Stored Procedures, ETLs en AWS y reglas por empresa.",
        ],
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
