import { Box, Link, type LinkProps } from "@chakra-ui/react";
import { GridFrame } from "../shared/GridFrame";

/** Device-style serial code shown after the name, purely decorative. */
const SERIAL_CODE = "MOD-DL-01";

const navLinkStyles: LinkProps = {
  textStyle: "label",
  display: "inline-flex",
  alignItems: "center",
  minHeight: "44px",
  color: "ink",
  textDecoration: "none",
  _hover: { color: "accent", textDecoration: "none" },
  _focusVisible: { outline: "2px solid", outlineColor: "accent", outlineOffset: "3px" },
};

export interface SiteNavProps {
  /** Owner name, shown as the nav's name code. */
  name: string;
  contactHref: string;
}

/** Thin top bar: name code at left, contact at right, one grid row tall from tablet up. */
export const SiteNav = ({ name, contactHref }: SiteNavProps) => {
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
        <Link href="/" {...navLinkStyles}>
          {name}
          <Box as="span" aria-hidden="true" display={{ base: "none", md: "inline" }} color="muted" whiteSpace="pre">
            {` // ${SERIAL_CODE}`}
          </Box>
        </Link>
        <Box as="nav" aria-label="Principal">
          <Link href={contactHref} {...navLinkStyles}>
            Contacto
          </Link>
        </Box>
      </GridFrame>
    </Box>
  );
};
