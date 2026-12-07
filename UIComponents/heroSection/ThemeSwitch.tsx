"use client";

import { Box, chakra } from "@chakra-ui/react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export interface ThemeSwitchProps {
  label: string;
  lightLabel: string;
  darkLabel: string;
}

/** Light/dark mode switch matching the schematic's mono industrial grammar. */
export const ThemeSwitch = ({ label, lightLabel, darkLabel }: ThemeSwitchProps) => {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";
  const activeText = isDark ? lightLabel : darkLabel;

  return (
    <chakra.button
      type="button"
      onClick={() => setTheme(nextTheme)}
      aria-label={label}
      aria-pressed={isDark}
      textStyle="label"
      display="inline-flex"
      alignItems="center"
      gap="2"
      minHeight="44px"
      paddingInline="2"
      color="ink"
      bg="transparent"
      border="none"
      cursor="pointer"
      _hover={{ color: "accentText" }}
      _focusVisible={{ outline: "2px solid", outlineColor: "accent", outlineOffset: "3px" }}
    >
      <Box
        as="span"
        aria-hidden="true"
        width="10px"
        height="10px"
        border="1.5px solid"
        borderColor="currentColor"
        bg={isDark ? "transparent" : "currentColor"}
        display="inline-block"
        flexShrink={0}
      />
      <span>{activeText}</span>
    </chakra.button>
  );
};
