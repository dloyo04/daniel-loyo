import { Box, Link, type LinkProps } from "@chakra-ui/react";
import type { Locale } from "@/features/portfolio/domain/locale";
import type { NavStrings } from "../i18n";
import { GridFrame } from "../shared/GridFrame";
import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeSwitch } from "./ThemeSwitch";

/** Device-style serial code shown after the name, purely decorative. */
const SERIAL_CODE = "MOD-DL-01";

const navLinkStyles: LinkProps = {
  textStyle: "label",
  display: "inline-flex",
  alignItems: "center",
  minHeight: "44px",
  color: "ink",
  textDecoration: "none",
  _hover: { color: "accentText", textDecoration: "none" },
  _focusVisible: { outline: "2px solid", outlineColor: "accent", outlineOffset: "3px" },
};

export interface SiteNavProps {
  /** Owner name, shown as the nav's name code. */
  name: string;
  contactHref: string;
  /** Home of the current language, the target of the name code. */
  homeHref: string;
  locale: Locale;
  strings: NavStrings;
}

/** Thin top bar: name code at left, language switch and contact at right, one grid row tall from tablet up. */
export const SiteNav = ({ name, contactHref, homeHref, locale, strings }: SiteNavProps) => {
  return (
    <Box as="header" height={{ base: "calc(var(--grid-cell) * 2)", md: "var(--grid-cell)" }}>
      <GridFrame
        height="full"
        display="flex"
        alignItems="center"
        justifyContent="space-between"
        gap="4"
        paddingInline="cell"
      >
        <Link href={homeHref} {...navLinkStyles}>
          {name}
          <Box as="span" aria-hidden="true" display={{ base: "none", md: "inline" }} color="muted" whiteSpace="pre">
            {` // ${SERIAL_CODE}`}
          </Box>
        </Link>
        <Box as="nav" aria-label={strings.label} display="flex" alignItems="center" columnGap={{ base: "3", md: "5" }}>
          <ThemeSwitch label={strings.themeLabel} lightLabel={strings.themeLight} darkLabel={strings.themeDark} />
          <LanguageSwitch locale={locale} label={strings.languageLabel} />
          <Link href={contactHref} {...navLinkStyles}>
            {strings.contact}
          </Link>
        </Box>
      </GridFrame>
    </Box>
  );
};
