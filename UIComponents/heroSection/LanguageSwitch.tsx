"use client";

import { Box, chakra, VisuallyHidden } from "@chakra-ui/react";
import { Fragment, useSyncExternalStore } from "react";
import { LOCALES, type Locale } from "@/features/portfolio/domain/locale";
import { LANGUAGE_NAMES, LOCALE_PATHS } from "../i18n";

const subscribeToHash = (onChange: () => void) => {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
};
const readHash = () => window.location.hash;
// The server has no hash: links render without it and gain it after hydration.
const readServerHash = () => "";

export interface LanguageSwitchProps {
  /** Language of the current page, marked as the active option. */
  locale: Locale;
  /** Accessible name of the group, in the page language. */
  label: string;
}

/**
 * ES / EN switch in the nav. Each option is a real link to that language's
 * page (works without scripting); on the client the links also carry the
 * current hash, so the visitor lands on the same section. The active option
 * is filled solid, like an engaged button, and marked with `aria-current`.
 */
export const LanguageSwitch = ({ locale, label }: LanguageSwitchProps) => {
  const hash = useSyncExternalStore(subscribeToHash, readHash, readServerHash);

  return (
    <Box role="group" aria-label={label} display="inline-flex" alignItems="center" columnGap="1">
      {LOCALES.map((option, index) => {
        const active = option === locale;
        const { code, name } = LANGUAGE_NAMES[option];
        return (
          <Fragment key={option}>
            {index > 0 && (
              <chakra.span aria-hidden="true" textStyle="label" color="muted">
                /
              </chakra.span>
            )}
            <chakra.a
              href={`${LOCALE_PATHS[option]}${hash}`}
              hrefLang={option}
              lang={option}
              aria-current={active ? "page" : undefined}
              textStyle="label"
              display="inline-flex"
              alignItems="center"
              minHeight="44px"
              paddingInline="0.5"
              color="ink"
              textDecoration="none"
              _focusVisible={{ outline: "2px solid", outlineColor: "accent", outlineOffset: "1px" }}
              css={{ "&:hover > span[data-chip]": active ? undefined : { color: "var(--chakra-colors-accent-text)" } }}
            >
              <chakra.span
                data-chip=""
                paddingInline="1.5"
                paddingBlock="0.5"
                borderWidth="1px"
                borderColor={active ? "ink" : "transparent"}
                bg={active ? "ink" : "transparent"}
                color={active ? "ground" : "ink"}
              >
                {code}
              </chakra.span>
              <VisuallyHidden>{` (${name})`}</VisuallyHidden>
            </chakra.a>
          </Fragment>
        );
      })}
    </Box>
  );
};
