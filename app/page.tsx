import { Box } from "@chakra-ui/react";

import { loadHomePageData } from "@/features";
import {
  buildConsoleContent,
  buildSequenceSteps,
  CircuitSequence,
  ContactSection,
  HeroSection,
  SiteFooter,
  SiteNav,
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
  const steps = buildSequenceSteps({ workExperience, projects });

  return (
    <>
      <SiteNav name={presentation.title} contactHref={CONTACT_HREF} />
      <Box as="main">
        <HeroSection presentation={presentation} contactHref={CONTACT_HREF} cvHref={CV_HREF} />
        <CircuitSequence content={consoleContent} steps={steps} number={1} />
        <ContactSection id={CONTACT_ANCHOR} socialLinks={socialLinks} cvHref={CV_HREF} number={2} />
      </Box>
      <SiteFooter name={presentation.title} socialLinks={socialLinks} cvHref={CV_HREF} />
    </>
  );
}
