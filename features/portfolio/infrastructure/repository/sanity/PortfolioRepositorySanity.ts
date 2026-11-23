import { getSanityClient } from "@/lib/sanity.client";
import { groq, SanityDocument } from "next-sanity";
import { Bio, Presentation, Project, SocialLink, WorkExperience } from "@/features";
import type { Locale } from "../../../domain/locale";
import { resolveLayers } from "./layersFromTags";


const projectsQuery = groq`*[_type == "project"] | order(startDate desc){
  ...,
  "imageUrl": imageUrl.asset->url
}`;
const bioQuery = groq`*[_type == "bio"][0]`;
const presentationQuery = groq`*[_type == "presentation"][0]{
  ...,
  "imageUrl": imageUrl.asset->url
}`;
const socialLinksQuery = groq`*[_type == "socialLink"]`;
const workExperienceQuery = groq`*[_type == "workExperience"] | order(startDate desc){
  ...,
  "imageUrl": imageUrl.asset->url
}`;

interface SanityProject extends SanityDocument {

  title: string;
  period: string;
  description: string;
  /** Optional screen-length summary; absent in the current studio schema. */
  summary?: string;
  projectUrl?: string;
  repositoryUrl?: string;
  imageUrl?: string;
  tags?: string[];
  /** Optional explicit stack layers; absent in the current studio schema. */
  layers?: string[];
}

interface SanityWorkExperience extends SanityDocument {
  title: string;
  company: string;
  period: string;
  description: string;
  /** Optional screen-length summary; absent in the current studio schema. */
  summary?: string;
  imageUrl?: string;
  tags?: string[];
  /** Optional explicit stack layers; absent in the current studio schema. */
  layers?: string[];
}

const toDomainProject = (sanityProject: SanityProject): Project => {
  return {
    id: sanityProject._id,
    title: sanityProject.title,
    period: sanityProject.period,
    description: sanityProject.description,
    summary: sanityProject.summary || undefined,
    projectUrl: sanityProject.projectUrl,
    repositoryUrl: sanityProject.repositoryUrl,
    imageUrl: sanityProject.imageUrl,
    tags: sanityProject.tags?.map((tag: string) => ({ name: tag })) || [],
    layers: resolveLayers(sanityProject.layers, sanityProject.tags ?? []),
  };
};

const toDomainWorkExperience = (sanityWork: SanityWorkExperience): WorkExperience => {
  return {
    id: sanityWork._id,
    title: sanityWork.title,
    company: sanityWork.company,
    period: sanityWork.period,
    description: sanityWork.description,
    summary: sanityWork.summary || undefined,
    imageUrl: sanityWork.imageUrl,
    tags: sanityWork.tags?.map((tag: string) => ({ name: tag })) || [],
    layers: resolveLayers(sanityWork.layers, sanityWork.tags ?? []),
  };
};

/**
 * Content locale seam. The current Sanity schema is single language: every
 * document holds Spanish copy and has no language field. All queries go
 * through this one function, so a future localized schema (a language field
 * or localized fields, defined in the Sanity Studio outside this repo) only
 * has to change it. Until then every locale is served the Spanish documents,
 * which is the graceful fallback for a missing translation.
 */
const fetchSingleLanguageContent = <T>(query: string, requestedLocale: Locale): Promise<T> => {
  // Not used by the single-language schema yet; kept so callers already pass it.
  void requestedLocale;
  return getSanityClient().fetch<T>(query);
};

export class PortfolioRepositorySanity {
  async getAllProjects(locale: Locale): Promise<Project[]> {
    const sanityProjects = await fetchSingleLanguageContent<SanityProject[]>(projectsQuery, locale);
    return sanityProjects.map(toDomainProject);
  }
  async getBio(locale: Locale): Promise<Bio> {
    return fetchSingleLanguageContent<Bio>(bioQuery, locale);
  }
  async getPresentation(locale: Locale): Promise<Presentation> {
    return fetchSingleLanguageContent<Presentation>(presentationQuery, locale);
  }
  async getSocialLinks(locale: Locale): Promise<SocialLink[]> {
    return fetchSingleLanguageContent<SocialLink[]>(socialLinksQuery, locale);
  }
  async getAllWorkExperience(locale: Locale): Promise<WorkExperience[]> {
    const sanityWorkExperience = await fetchSingleLanguageContent<SanityWorkExperience[]>(workExperienceQuery, locale);
    return sanityWorkExperience.map(toDomainWorkExperience);
  }
}
