import type { Locale } from "../../domain";
import { getAllProjectsUseCase, getBioUseCase, getPresentationUseCase, getSocialLinksUseCase, getAllWorkExperienceUseCase } from "../usecases";

export const loadHomePageData = async (locale: Locale) => {
  const [projects, bio, presentation, socialLinks, workExperience] = await Promise.all([
    getAllProjectsUseCase(locale),
    getBioUseCase(locale),
    getPresentationUseCase(locale),
    getSocialLinksUseCase(locale),
    getAllWorkExperienceUseCase(locale),
  ]);


  return { projects, bio, socialLinks, presentation, workExperience };
};
