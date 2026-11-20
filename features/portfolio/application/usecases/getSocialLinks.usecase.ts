import { Locale, SocialLink } from "../../domain";
import { portfolioRepository } from "../../infrastructure";

export const getSocialLinksUseCase = async (locale: Locale): Promise<SocialLink[]> => {
  return portfolioRepository.getSocialLinks(locale);
};
