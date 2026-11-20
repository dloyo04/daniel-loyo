

import { Project, SocialLink, Bio, Presentation, WorkExperience } from '../../../domain/portfolio.types';
import type { Locale } from '../../../domain/locale';


export const mockProjects: Project[] = [
  {
    id: 'proj-1',
    period: '2023 - Presente',
    title: 'Mercadito Ecommerce',
    description: 'Una plataforma web completa para la gestión de productos y pedidos, construida con Clean Architecture y Next.js.',
    imageUrl: '/images/mercadito.png',
    projectUrl: 'https://ecommercewithreact-a20oe9y99-dloyo04s-projects.vercel.app/',
    tags: [
      { name: 'Next.js' },
      { name: 'TypeScript' },
      { name: 'Chakra UI' },
    ],
  },
  {
    id: 'proj-2',
    period: '2020 - 2022',
    title: 'Avoshop Ecommerce',
    description: 'El mismo sitio que estás viendo ahora, enfocado en animaciones y una experiencia de usuario fluida.',
    imageUrl: '/images/avoShop.png',
    projectUrl: 'https://avocado-shop-b6mouuox0-dloyo04s-projects.vercel.app/',
    tags: [
      { name: 'Next.js', },
      { name: 'Framer Motion', },
    ],
  },
];

export const mockWorkExperience: WorkExperience[] = [
  {
    id: 'work-1',
    period: 'Octubre 2025 - Actualidad',
    title: 'Desarrollador Full Stack',
    company: 'Tiendas Daka',
    description: 'Desarrollador Full Stack responsable y encargado del proyecto de gestión y automatización de gastos e importación de mercancías marítimas internacionales. Responsable de la arquitectura y desarrollo integral (end-to-end) de una aplicación para la gestión de gastos nacionales y logística de importaciones. Desarrollo completo del Backend con NestJS incluyendo API REST, lógica de negocio, modelado de base de datos relacional con TypeORM, gestión de datos maestros y sistema de trazabilidad y auditoría de punta a punta. Construcción y mantenimiento de la interfaz de usuario (UI/UX) con Vue.js para la administración en una interfaz de dashboard. Integración con SAP para sincronización de facturas de anticipos y pagos, automatizando procesos internos y mejorando el control de la gestión naviera.',
    imageUrl: '/images/tiendas-daka.png',
    tags: [
      { name: 'NestJS' },
      { name: 'Vue.js' },
      { name: 'TypeORM' },
      { name: 'PostgreSQL' },
      { name: 'SAP Integration' },
      { name: 'TypeScript' },
    ],
  },
];

export const mockBio: Bio = {
  heading: "Un poco sobre mí",
  paragraphs: [
    "Soy un desarrollador apasionado por crear interfaces de usuario intuitivas y performantes.",
    "Con experiencia en el ecosistema de React y un fuerte enfoque en la arquitectura de software, busco transformar ideas complejas en productos digitales elegantes y funcionales."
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
const englishProjectText: Record<string, Pick<Project, 'period' | 'description'>> = {
  'proj-1': {
    period: '2023 - Present',
    description: 'A complete web platform for managing products and orders, built with Clean Architecture and Next.js.',
  },
  'proj-2': {
    period: '2020 - 2022',
    description: 'The same site you are looking at now, focused on animations and a smooth user experience.',
  },
};

const englishWorkText: Record<string, Pick<WorkExperience, 'period' | 'title' | 'description'>> = {
  'work-1': {
    period: 'October 2025 - Present',
    title: 'Full Stack Developer',
    description: 'Full Stack Developer responsible for and in charge of the project for managing and automating expenses and international maritime goods imports. Responsible for the architecture and end-to-end development of an application for national expense management and import logistics. Complete backend development with NestJS, including the REST API, business logic, relational database modeling with TypeORM, master data management and an end-to-end traceability and audit system. Building and maintaining the user interface (UI/UX) with Vue.js for administration in a dashboard interface. Integration with SAP to synchronize advance invoices and payments, automating internal processes and improving control of shipping management.',
  },
};

const englishBio: Bio = {
  heading: 'A little about me',
  paragraphs: [
    'I am a developer passionate about building intuitive, performant user interfaces.',
    'With experience in the React ecosystem and a strong focus on software architecture, I aim to turn complex ideas into elegant, functional digital products.',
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
