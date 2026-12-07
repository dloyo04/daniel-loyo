export interface Tag {
  name: string;
}

/**
 * Layers of the full stack that a role or project can touch, in the order the
 * site draws them: web front end, mobile, API and cloud, data, ERP.
 */
export const LAYER_IDS = ['web', 'mobile', 'api', 'aws', 'data', 'erp'] as const;

export type LayerId = (typeof LAYER_IDS)[number];

export const isLayerId = (value: string): value is LayerId => (LAYER_IDS as readonly string[]).includes(value);

export interface Project {
  id: string;
  period: string;
  title: string;
  projectUrl?: string;
  description: string;
  /**
   * Optional screen-length version of `description` (one or two sentences),
   * shown on the console screen; the full description stays in the page text.
   */
  summary?: string;
  imageUrl?: string;
  repositoryUrl?: string;
  tags: Tag[];
  /** Stack layers the project touched, declared explicitly (never guessed from tags in the UI). */
  layers?: LayerId[];
}

export interface WorkExperience {
  id: string;
  period: string;
  title: string;
  company: string;
  description: string;
  /**
   * Optional screen-length version of `description` (one or two sentences),
   * shown on the console screen; the full description stays in the page text.
   */
  summary?: string;
  imageUrl?: string;
  repositoryUrl?: string;
  tags: Tag[];
  /** Stack layers the role touched, declared explicitly (never guessed from tags in the UI). */
  layers?: LayerId[];
}

export interface SocialLink {
  platform: 'GitHub' | 'LinkedIn' | 'Email' | 'Curriculum';
  url: string;
  handle: string;
}

export interface Bio {
  heading: string;
  paragraphs: string[];
}

export interface Presentation {
  imageUrl: string;
  title: string;
  subtitle: string;
}

export interface SiteFooterProps {
  socialLinks: Omit<SocialLink[], 'Email'>;
}

export interface SendEmailParams {
  email: string;
  message: string;
}
