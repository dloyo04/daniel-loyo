import { Locale, WorkExperience } from "../../domain";
import { portfolioRepository } from "../../infrastructure/singleton/portfolioRepository";

export const getAllWorkExperienceUseCase = async (locale: Locale): Promise<WorkExperience[]> => {
    return portfolioRepository.getAllWorkExperience(locale);
};
