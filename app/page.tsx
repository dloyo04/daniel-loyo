import { Box, VStack } from "@chakra-ui/react";

import { loadHomePageData } from "@/features";
import {
  AboutSection,
  buildConsoleContent,
  ConsoleSection,
  ContactSection,
  HeroSection,
  MainContainer,
  ProjectSection,
  SiteFooter,
  SiteNav,
  WorkSection,
} from "@/UIComponents";

const CONTACT_ANCHOR = "contacto";
const CONTACT_HREF = `#${CONTACT_ANCHOR}`;
const CV_HREF = "/CV.pdf";

export default async function HomePage() {

  const { projects, bio, socialLinks, presentation, workExperience } = await loadHomePageData();
  const consoleContent = buildConsoleContent({
    presentation,
    bio,
    workExperience,
    projects,
    socialLinks,
    cvHref: CV_HREF,
  });

  return (
    <>
      <SiteNav name={presentation.title} contactHref={CONTACT_HREF} />
      <Box as="main">
        <HeroSection presentation={presentation} contactHref={CONTACT_HREF} cvHref={CV_HREF} />
        <ConsoleSection content={consoleContent} />
        <MainContainer as="div">
          <VStack gap={"16"} align="stretch">
            <AboutSection bio={bio} />
            <WorkSection workExperience={workExperience} />
            <ProjectSection projects={projects} />
            <Box id={CONTACT_ANCHOR} scrollMarginTop="cell">
              <ContactSection socialLinks={socialLinks} />
            </Box>
          </VStack>
        </MainContainer>
      </Box>
      <SiteFooter socialLinks={socialLinks} />
    </>
  );
}
