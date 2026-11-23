import { Presentation } from "@/features";
import { Box, Flex, Heading, Text } from "@chakra-ui/react";
import type { DiagramStrings, HeroStrings } from "../i18n";
import { GridFrame } from "../shared/GridFrame";
import { HazardRule } from "../shared/HazardRule";
import { HeroActions } from "./HeroActions";
import { WiringDiagram } from "./WiringDiagram";

interface HeroSectionProps {
  presentation: Presentation;
  contactHref: string;
  cvHref: string;
  strings: HeroStrings;
  diagramLabels: DiagramStrings;
  /** Visually hidden note for links that open in a new tab. */
  newTabLabel: string;
}

/**
 * First viewport: title block in the upper rows, the hazard rule crossing the
 * full width, then the stack wiring diagram with the actions at its terminal.
 * Every block height is a whole number of grid cells, so the diagram nodes sit
 * on the page grid.
 */
export const HeroSection = ({
  presentation,
  contactHref,
  cvHref,
  strings,
  diagramLabels,
  newTabLabel,
}: HeroSectionProps) => {
  return (
    <Box as="section" aria-labelledby="hero-title" position="relative">
      <GridFrame>
        <Flex
          direction="column"
          justifyContent="center"
          gap={{ base: "2", md: "3" }}
          minHeight={{
            base: "calc(var(--grid-cell) * 5)",
            md: "calc(var(--grid-cell) * 4)",
            lg: "calc(var(--grid-cell) * 3)",
          }}
          paddingInlineStart="cell"
        >
          <Heading
            id="hero-title"
            as="h1"
            textStyle="display"
            // Sized in grid cells so the name fits the frame at every breakpoint:
            // two lines on phones, one line from tablet up (96px on desktop).
            fontSize={{
              base: "calc(var(--grid-cell) * 1.15)",
              md: "calc(var(--grid-cell) * 1.45)",
              xl: "calc(var(--grid-cell) * 1.6)",
            }}
            textWrap="balance"
          >
            {presentation.title}
          </Heading>
          <Text
            fontFamily="heading"
            fontSize={{ base: "calc(var(--grid-cell) * 0.4)", md: "calc(var(--grid-cell) * 0.45)", lg: "calc(var(--grid-cell) * 0.4)" }}
            letterSpacing={{ base: "0.14em", md: "0.2em" }}
            lineHeight="1.3"
            textTransform="uppercase"
            // Hazard red holds 3:1 only as large text: below 24px (phones,
            // tablets) the subtitle uses the darker hazard text token.
            color={{ base: "accentText", lg: "accent" }}
          >
            {presentation.subtitle}
          </Text>
        </Flex>
      </GridFrame>

      {/* The rule's centre sits exactly on the grid line between title and diagram. */}
      <Box position="relative" height="0" css={{ "--rule-node-col": { base: "8", md: "15", xl: "19" } }}>
        <HazardRule
          node
          thickness="6px"
          nodePosition="calc(var(--frame-offset) + var(--grid-cell) * var(--rule-node-col))"
          position="absolute"
          top="0"
          left="0"
          transform="translateY(-50%)"
        />
      </Box>

      <GridFrame>
        <WiringDiagram
          labels={diagramLabels}
          terminalSlot={
            <HeroActions contactHref={contactHref} cvHref={cvHref} strings={strings} newTabLabel={newTabLabel} />
          }
        />
      </GridFrame>
    </Box>
  );
};
