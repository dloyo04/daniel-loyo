"use client";

import { VisuallyHidden } from "@chakra-ui/react";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { SignalButton } from "../shared/SignalButton";

export interface HeroActionsProps {
  contactHref: string;
  cvHref: string;
}

/** Primary actions sitting at the wiring diagram's terminal node. */
export const HeroActions = ({ contactHref, cvHref }: HeroActionsProps) => {
  return (
    <>
      <SignalButton href={contactHref} bg="ground" trailing={<LuArrowRight aria-hidden="true" />}>
        Contacto
      </SignalButton>
      <SignalButton
        href={cvHref}
        target="_blank"
        rel="noopener noreferrer"
        bg="ground"
        trailing={<LuArrowUpRight aria-hidden="true" />}
      >
        CV.PDF
        <VisuallyHidden> (se abre en una pestaña nueva)</VisuallyHidden>
      </SignalButton>
    </>
  );
};
