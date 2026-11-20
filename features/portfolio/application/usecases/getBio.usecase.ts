import { Bio, Locale } from "../../domain";
import { portfolioRepository } from "../../infrastructure";

export const getBioUseCase = async (locale: Locale): Promise<Bio> => {
  return portfolioRepository.getBio(locale);
};
