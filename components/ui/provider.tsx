"use client";

import { ColorModeProvider } from "@/components/ui/color-mode";
import { ChakraProvider } from "@chakra-ui/react";
import { system } from "@/theme";
import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";

// The retro schematic world lives on a light paper ground only, so the color
// mode is forced to light and the OS preference is ignored.
export function Provider(props: { children: React.ReactNode }) {
  return (
    <ChakraProvider value={system}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">
          <ColorModeProvider
            attribute="class"
            forcedTheme="light"
            defaultTheme="light"
            enableSystem={false}
            {...props}
          />
        </MotionConfig>
      </LazyMotion>
    </ChakraProvider>
  );
}
