import { getSanityClient } from "@/lib/sanity.client";
import { groq, SanityDocument } from "next-sanity";
import { Bio, Presentation, Project, SocialLink, WorkExperience } from "@/features";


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
  projectUrl?: string;
  repositoryUrl?: string;
  imageUrl?: string;
  tags?: string[];
}

interface SanityWorkExperience extends SanityDocument {
  title: string;
  company: string;
  period: string;
  description: string;
  imageUrl?: string;
  tags?: string[];
}

const toDomainProject = (sanityProject: SanityProject): Project => {
  return {
    id: sanityProject._id,
    title: sanityProject.title,
    period: sanityProject.period,
    description: sanityProject.description,
    projectUrl: sanityProject.projectUrl,
    repositoryUrl: sanityProject.repositoryUrl,
    imageUrl: sanityProject.imageUrl,
    tags: sanityProject.tags?.map((tag: string) => ({ name: tag })) || [],
  };
};

const toDomainWorkExperience = (sanityWork: SanityWorkExperience): WorkExperience => {
  return {
    id: sanityWork._id,
    title: sanityWork.title,
    company: sanityWork.company,
    period: sanityWork.period,
    description: sanityWork.description,
    imageUrl: sanityWork.imageUrl,
    tags: sanityWork.tags?.map((tag: string) => ({ name: tag })) || [],
  };
};

export class PortfolioRepositorySanity {
  async getAllProjects(): Promise<Project[]> {
    const sanityProjects = await getSanityClient().fetch<SanityProject[]>(projectsQuery);
    return sanityProjects.map(toDomainProject);
  }
  async getBio(): Promise<Bio> {
    return getSanityClient().fetch(bioQuery);
  }
  async getPresentation(): Promise<Presentation> {
    return getSanityClient().fetch(presentationQuery);
  }
  async getSocialLinks(): Promise<SocialLink[]> {
    return getSanityClient().fetch(socialLinksQuery);
  }
  async getAllWorkExperience(): Promise<WorkExperience[]> {
    const sanityWorkExperience = await getSanityClient().fetch<SanityWorkExperience[]>(workExperienceQuery);
    return sanityWorkExperience.map(toDomainWorkExperience);
  }
}

