import { isSanityConfigured } from "@/lib/sanity.client";
import { PortfolioRepositoryMock } from "../repository/sanity/PortfolioRepositoryMock";
import { PortfolioRepositorySanity } from "../repository/sanity/PortfolioRepositorySanity";

/** Public contract shared by the Sanity and mock repositories. */
export type PortfolioRepository = Pick<
  PortfolioRepositorySanity,
  "getAllProjects" | "getBio" | "getPresentation" | "getSocialLinks" | "getAllWorkExperience"
>;

const createPortfolioRepository = (): PortfolioRepository => {
  if (isSanityConfigured) {
    return new PortfolioRepositorySanity();
  }

  console.warn(
    "[portfolio] NEXT_PUBLIC_SANITY_PROJECT_ID is not set: serving mock portfolio content.",
  );
  return new PortfolioRepositoryMock();
};

export const portfolioRepository: PortfolioRepository = createPortfolioRepository();
