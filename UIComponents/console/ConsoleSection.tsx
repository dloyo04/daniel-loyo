import { Box } from "@chakra-ui/react";
import { GridFrame } from "../shared/GridFrame";
import { SectionHeader } from "../shared/SectionHeader";
import { RetroConsole } from "./RetroConsole";
import type { ConsoleContent } from "./console.types";

interface ConsoleSectionProps {
  content: ConsoleContent;
}

/**
 * Temporary home of the console, right after the hero, until the pinned
 * scroll sequence takes it over. Sized in whole grid cells and centred on the
 * frame so the case sits on the page grid.
 */
export const ConsoleSection = ({ content }: ConsoleSectionProps) => {
  return (
    <Box as="section" aria-labelledby="console-title" paddingBlock="cell">
      <GridFrame>
        <SectionHeader id="console-title" number={2} label="Consola" paddingInlineStart="cell" />
        {/*
          Phones: full bleed, so the whole case fits at a legible screen size.
          The pull-back repeats --frame-offset against 100vw, because that
          variable's 100% would resolve against this box instead of the page.
        */}
        <Box
          marginTop="cell"
          marginInlineStart={{
            base: "calc(-1 * max(0px, round(down, (100vw - var(--frame-width)) / 2, var(--grid-cell))))",
            md: "auto",
          }}
          marginInlineEnd={{ base: "0", md: "auto" }}
          width={{ base: "100vw", md: "calc(var(--grid-cell) * 12)", lg: "calc(var(--grid-cell) * 10)" }}
        >
          <RetroConsole content={content} defaultTab="perfil" label="Consola de Daniel Loyo" />
        </Box>
      </GridFrame>
    </Box>
  );
};
