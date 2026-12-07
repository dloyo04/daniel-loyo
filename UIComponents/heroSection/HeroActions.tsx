"use client";

import { VisuallyHidden } from "@chakra-ui/react";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import type { HeroStrings } from "../i18n";
import { SignalButton } from "../shared/SignalButton";

export interface HeroActionsProps {
  contactHref: string;
  cvHref: string;
  strings: HeroStrings;
  /** Visually hidden note for links that open in a new tab. */
  newTabLabel: string;
}

/** Primary actions sitting at the wiring diagram's terminal node. */
export const HeroActions = ({ contactHref, cvHref, strings, newTabLabel }: HeroActionsProps) => {
  return (
    <>
      <SignalButton href={contactHref} bg="ground" trailing={<LuArrowRight aria-hidden="true" />}>
        {strings.contact}
      </SignalButton>
      <SignalButton
        href={cvHref}
        target="_blank"
        rel="noopener noreferrer"
        bg="ground"
        trailing={<LuArrowUpRight aria-hidden="true" />}
      >
        {strings.cv}
        <VisuallyHidden>{newTabLabel}</VisuallyHidden>
      </SignalButton>
    </>
  );
};
