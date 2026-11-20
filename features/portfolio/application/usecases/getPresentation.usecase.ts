import { Locale, Presentation } from "../../domain";
import { portfolioRepository } from "../../infrastructure";

export const getPresentationUseCase = async (locale: Locale): Promise<Presentation> => {
  return portfolioRepository.getPresentation(locale);
};
