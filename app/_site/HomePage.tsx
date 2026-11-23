import { Box } from "@chakra-ui/react";

import { loadHomePageData, type Locale } from "@/features";
import {
  buildConsoleContent,
  buildSequenceSteps,
  CircuitSequence,
  ContactSection,
  getDictionary,
  HeroSection,
  LOCALE_PATHS,
  SiteFooter,
  SiteNav,
} from "@/UIComponents";

// Anchors are the same in both languages, so the language switch keeps the hash.
const CONTACT_ANCHOR = "contacto";
const CONTACT_HREF = `#${CONTACT_ANCHOR}`;
const CV_HREF = "/CV.pdf";

/** The home page in one language: content from the repository, UI strings from the dictionary. */
export async function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { projects, bio, socialLinks, presentation, workExperience } = await loadHomePageData(locale);
  const consoleContent = buildConsoleContent({
    presentation,
    bio,
    workExperience,
    projects,
    socialLinks,
    cvHref: CV_HREF,
    strings: dict.console,
    platforms: dict.common.platforms,
  });
  const steps = buildSequenceSteps({
    workExperience,
    projects,
    nodeLabels: dict.diagram.nodes,
    profileLabel: dict.sequence.intro,
  });
  const { technologies, newTab, platforms } = dict.common;
  const { tabs, tablistLabel, boot, skipBoot, empty, more, restart, pageLabel } = dict.console;

  return (
    <>
      <SiteNav
        name={presentation.title}
        contactHref={CONTACT_HREF}
        homeHref={LOCALE_PATHS[locale]}
        locale={locale}
        strings={dict.nav}
      />
      <Box as="main">
        <HeroSection
          presentation={presentation}
          contactHref={CONTACT_HREF}
          cvHref={CV_HREF}
          strings={dict.hero}
          diagramLabels={dict.diagram}
          newTabLabel={newTab}
        />
        <CircuitSequence
          content={consoleContent}
          steps={steps}
          number={1}
          strings={dict.sequence}
          diagramLabels={dict.diagram}
          consoleLabel={dict.console.label}
          consoleStrings={{ tabs, tablistLabel, boot, skipBoot, empty, more, restart, pageLabel, technologies, newTab }}
        />
        <ContactSection
          id={CONTACT_ANCHOR}
          socialLinks={socialLinks}
          cvHref={CV_HREF}
          number={2}
          locale={locale}
          strings={dict.contact}
          common={{ platforms, newTab }}
        />
      </Box>
      <SiteFooter
        name={presentation.title}
        socialLinks={socialLinks}
        cvHref={CV_HREF}
        strings={dict.footer}
        common={{ platforms, newTab }}
      />
    </>
  );
}
