import { Locale, Project } from "../../domain";
import { portfolioRepository } from "../../infrastructure";

export const getAllProjectsUseCase = async (locale: Locale): Promise<Project[]> => {
  return portfolioRepository.getAllProjects(locale);
};
