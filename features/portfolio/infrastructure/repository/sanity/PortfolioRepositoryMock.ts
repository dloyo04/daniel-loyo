

import { Project, SocialLink, Bio, Presentation, WorkExperience } from '../../../domain/portfolio.types';
import type { Locale } from '../../../domain/locale';


export const mockProjects: Project[] = [];

export const mockWorkExperience: WorkExperience[] = [
  {
    id: 'work-1',
    period: 'Marzo 2026 - Actualidad',
    title: 'Ingeniero de Desarrollo de Software (Full Stack / Mobile Developer)',
    company: 'Intelix Synergy',
    description:
      'Participo en el ecosistema comercial mayorista (AFV — Automatización de Fuerza de Ventas, ~250K usuarios activos, +100K vendedores y +500K clientes): una app móvil offline-first usada en campo para catálogo, pedidos, cobranzas, retenciones, rutas GPS e impresión térmica Bluetooth, sincronizada bidireccionalmente con Softland ERP. Trabajo en la migración progresiva (Strangler Pattern) del motor de sincronización SmartDataSynchronizer desde Java 8 a Kotlin Multiplatform (KMP) con Ktor, SQLDelight, SQLite y patrón Outbox; en módulos nativos iOS en Swift (Dynamic Island); en microservicios y ETLs en AWS (Lambdas en Node.js, Python y Go, AWS Glue, S3, EventBridge y alertas de reposición); y en las consolas web de administración de roles, permisos y auditoría.',
    summary:
      'App móvil AFV offline-first (~250K usuarios) sincronizada con Softland ERP. Migración a Kotlin KMP (Ktor, SQLDelight, SQLite), iOS en Swift, microservicios AWS (Lambdas, Glue, S3 en Go/Python/JS) y consolas web.',
    imageUrl: '/images/intelix.png',
    tags: [
      { name: 'Kotlin' },
      { name: 'Ktor' },
      { name: 'KMP' },
      { name: 'SQLDelight' },
      { name: 'SQLite' },
      { name: 'Offline-First' },
      { name: 'Swift' },
      { name: 'Go' },
      { name: 'Python' },
      { name: 'JavaScript' },
      { name: 'AWS' },
      { name: 'Lambdas' },
      { name: 'Glue' },
      { name: 'S3' },
      { name: 'Microservicios' },
      { name: 'Softland ERP' },
      { name: 'React.js' },
    ],
    layers: ['web', 'mobile', 'api', 'aws', 'data', 'erp'],
  },
  {
    id: 'work-2',
    period: 'Diciembre 2025 - Marzo 2026',
    title: 'Desarrollador Full Stack & Especialista en Automatización con IA',
    company: 'Agencia de Marketing y Ventas',
    description:
      'Participé en el diseño y despliegue en producción (Docker) de una plataforma de entrenamiento de equipos de ventas con arquitectura "Split-Brain" en n8n: dos agentes coordinados con LLMs, AI harnesses, RAG y Qdrant donde uno simula clientes reales en escenarios comerciales y otro audita la conversación y genera reportes automáticos de desempeño. Además construí bots autónomos en NestJS que sincronizan y publican contenido automáticamente desde Google Drive hacia la API de Threads vía cron jobs, junto a utilidades en TypeScript para conversión masiva de multimedia en Telegram.',
    summary:
      'Plataforma de entrenamiento comercial con IA ("Split-Brain" en n8n, Docker, LLMs, RAG y Qdrant) que simula clientes y audita llamadas, más bots autónomos en NestJS (Drive a Threads) y herramientas en Telegram.',
    imageUrl: '/images/agencia-ia.png',
    tags: [
      { name: 'NestJS' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'n8n' },
      { name: 'Docker' },
      { name: 'RAG' },
      { name: 'Qdrant' },
      { name: 'LLMs' },
    ],
    layers: ['api', 'data'],
  },
  {
    id: 'work-3',
    period: 'Octubre 2025 - Diciembre 2025',
    title: 'Desarrollador Full Stack',
    company: 'Tiendas Daka',
    description:
      'Construí de punta a punta una aplicación corporativa interna para centralizar y automatizar el control de gastos nacionales, compras internacionales y tracking logístico de envíos marítimos. La plataforma combina una API REST en NestJS con TypeScript, TypeORM y PostgreSQL (datos maestros, trazabilidad y auditoría), un dashboard administrativo en Vue.js y una capa de integración directa con SAP ERP para sincronizar facturas de anticipos, pagos y operaciones de importación.',
    summary:
      'Aplicación corporativa de control de gastos nacionales, compras internacionales y tracking marítimo: API en NestJS + TypeORM + PostgreSQL, dashboard en Vue.js e integración con SAP ERP.',
    imageUrl: '/images/tiendas-daka.png',
    tags: [
      { name: 'NestJS' },
      { name: 'JavaScript' },
      { name: 'Vue.js' },
      { name: 'TypeORM' },
      { name: 'PostgreSQL' },
      { name: 'SAP ERP' },
      { name: 'TypeScript' },
    ],
    layers: ['web', 'api', 'data', 'erp'],
  },
  {
    id: 'work-4',
    period: 'Mayo 2025 - Agosto 2025',
    title: 'Desarrollador Full Stack',
    company: 'Zyncross',
    description:
      'Participé en el desarrollo de una plataforma E-commerce de alto rendimiento para una compañía de software en Argentina, enfocada en escalabilidad y renderizado SSR con Next.js y Material UI. Construí el backend y el sistema completo de autenticación (login y sesiones) aplicando Clean Architecture, TypeScript estricto y modelado relacional con Prisma.',
    summary:
      'Plataforma E-commerce de alto rendimiento (Next.js SSR y Material UI): desarrollo del backend y sistema de autenticación con Clean Architecture, TypeScript estricto y Prisma.',
    imageUrl: '/images/zyncross.png',
    tags: [
      { name: 'Next.js' },
      { name: 'React.js' },
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'Prisma' },
      { name: 'Material UI' },
      { name: 'Clean Architecture' },
    ],
    layers: ['web', 'api', 'data'],
  },
];

// Full stack positioning from the owner's CV.
export const mockBio: Bio = {
  heading: "Perfil profesional",
  paragraphs: [
    "Desarrollador Full Stack en Carabobo, Venezuela, con experiencia en sistemas de alta disponibilidad, microservicios en AWS, páginas web y aplicaciones multiplataforma.",
    "Especializado en integridad y sincronización de datos, arquitectura limpia, integraciones ERP (SAP y Softland) y automatizaciones con IA.",
  ]
};

export const mockSocialLinks: SocialLink[] = [
  { platform: 'GitHub', url: 'https://github.com/dloyo04', handle: '@dloyo04' },
  { platform: 'LinkedIn', url: 'https://linkedin.com/in/daniel-loyo-dev', handle: 'Daniel Loyo' },
  { platform: 'Email', url: 'mailto:dloyo04@gmail.com', handle: 'dloyo04@gmail.com' },
  { platform: 'Curriculum', url: '#', handle: 'Mi CV' },
];

export const mockPresentation: Presentation = {
  imageUrl: "/images/portrait.png",
  title: "Daniel Loyo",
  subtitle: "Full Stack Developer",
};

/**
 * English versions of the mock records: only the translatable text, keyed by
 * record id; ids, URLs, images and tags are shared with the Spanish records.
 */
const englishProjectText: Record<string, Pick<Project, 'period' | 'description'>> = {};

const englishWorkText: Record<string, Pick<WorkExperience, 'period' | 'title' | 'description' | 'summary'>> = {
  'work-1': {
    period: 'March 2026 - Present',
    title: 'Software Development Engineer (Full Stack / Mobile Developer)',
    description:
      'Work across the wholesale field-sales ecosystem (AFV — Sales Force Automation, ~250K active users, +100K sales reps and +500K clients): an offline-first mobile app used in the field for product catalogs, orders, collections, tax withholdings, GPS routes and Bluetooth thermal printing, synced bidirectionally with Softland ERP. Contribute to the Strangler-Pattern migration of SmartDataSynchronizer from Java 8 to Kotlin Multiplatform (KMP) with Ktor, SQLDelight, SQLite and Outbox; native iOS modules in Swift (Dynamic Island); AWS serverless microservices and ETLs (Node.js, Python and Go Lambdas, AWS Glue, S3, EventBridge and replenishment alerts); and web admin consoles for roles, permissions and auditing.',
    summary:
      'Offline-first AFV field-sales app (~250K users) synced with Softland ERP. Migration to Kotlin KMP (Ktor, SQLDelight, SQLite), native iOS in Swift, AWS microservices (Lambdas, Glue, S3 in Go/Python/JS) and web consoles.',
  },
  'work-2': {
    period: 'December 2025 - March 2026',
    title: 'Full Stack Developer & AI Automation Specialist',
    description:
      'Designed and deployed to production (Docker) a sales training platform with a "Split-Brain" architecture in n8n: two coordinated agents using LLMs, AI harnesses, RAG and Qdrant where one simulates real buyers and the other audits conversations with automated performance reports. Also built autonomous NestJS bots that sync and publish content from Google Drive to the Threads API via cron jobs, plus TypeScript utilities for bulk media conversion on Telegram.',
    summary:
      'AI sales training platform ("Split-Brain" in n8n, Docker, LLMs, RAG and Qdrant) simulating buyers and auditing calls, plus autonomous NestJS bots (Drive to Threads) and Telegram media tools.',
  },
  'work-3': {
    period: 'October 2025 - December 2025',
    title: 'Full Stack Developer',
    description:
      'Built end-to-end an internal corporate application to centralize and automate national expense control, international purchasing and maritime shipment tracking. Combines a NestJS REST API with TypeScript, TypeORM and PostgreSQL (master data, traceability and audit trails), a Vue.js admin dashboard, and direct SAP ERP integration to sync advance invoices, payments and import logistics.',
    summary:
      'Corporate app for national expenses, international purchasing and maritime tracking: NestJS + TypeORM + PostgreSQL API, Vue.js admin dashboard and SAP ERP integration.',
  },
  'work-4': {
    period: 'May 2025 - August 2025',
    title: 'Full Stack Developer',
    description:
      'Contributed to a high-performance E-commerce platform for an Argentine software company focused on scalability and Next.js SSR with Material UI. Built the backend and full authentication system (login and sessions) using Clean Architecture, strict TypeScript and Prisma.',
    summary:
      'High-performance E-commerce platform (Next.js SSR and Material UI): backend and authentication system built with Clean Architecture, strict TypeScript and Prisma.',
  },
};

const englishBio: Bio = {
  heading: 'Professional profile',
  paragraphs: [
    'Full Stack Developer based in Carabobo, Venezuela, experienced in high-availability systems, AWS microservices, web applications and cross-platform apps.',
    'Specialized in data integrity and synchronization, clean architecture, ERP integrations (SAP and Softland) and AI automations.',
  ],
};

const englishSocialHandles: Partial<Record<SocialLink['platform'], string>> = {
  Curriculum: 'My CV',
};

interface MockContent {
  projects: Project[];
  workExperience: WorkExperience[];
  bio: Bio;
  socialLinks: SocialLink[];
  presentation: Presentation;
}

const mockContent: Record<Locale, MockContent> = {
  es: {
    projects: mockProjects,
    workExperience: mockWorkExperience,
    bio: mockBio,
    socialLinks: mockSocialLinks,
    presentation: mockPresentation,
  },
  en: {
    projects: mockProjects.map((project) => ({ ...project, ...englishProjectText[project.id] })),
    workExperience: mockWorkExperience.map((work) => ({ ...work, ...englishWorkText[work.id] })),
    bio: englishBio,
    socialLinks: mockSocialLinks.map((link) => ({ ...link, handle: englishSocialHandles[link.platform] ?? link.handle })),
    presentation: mockPresentation,
  },
};

/**
 * In-memory repository with the same public contract as
 * `PortfolioRepositorySanity`, used when Sanity is not configured
 * (local development and builds without environment variables).
 */
export class PortfolioRepositoryMock {
  async getAllProjects(locale: Locale): Promise<Project[]> {
    return mockContent[locale].projects;
  }
  async getBio(locale: Locale): Promise<Bio> {
    return mockContent[locale].bio;
  }
  async getPresentation(locale: Locale): Promise<Presentation> {
    return mockContent[locale].presentation;
  }
  async getSocialLinks(locale: Locale): Promise<SocialLink[]> {
    return mockContent[locale].socialLinks;
  }
  async getAllWorkExperience(locale: Locale): Promise<WorkExperience[]> {
    return mockContent[locale].workExperience;
  }
}
