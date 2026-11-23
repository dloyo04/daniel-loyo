"use client";

import { Heading, chakra, type HeadingProps } from "@chakra-ui/react";

export interface SectionHeaderProps extends Omit<HeadingProps, "children" | "as"> {
  /** Sequence number, zero padded to two digits (1 -> "01"). */
  number?: number | string;
  label: string;
  as?: "h2" | "h3" | "h4";
}

const formatNumber = (value: number | string) =>
  typeof value === "number" ? String(value).padStart(2, "0") : value;

/**
 * Numbered section heading in monospaced tracked caps, e.g. "01 PERFIL".
 * Number and label live inside one heading element, so it reads as one title.
 */
export const SectionHeader = ({ number, label, as = "h2", ...rest }: SectionHeaderProps) => {
  return (
    <Heading
      as={as}
      display="flex"
      alignItems="baseline"
      flexWrap="wrap"
      columnGap="1em"
      fontFamily="mono"
      fontWeight="normal"
      fontSize={{ base: "sm", md: "md" }}
      lineHeight="1.3"
      letterSpacing="0.18em"
      textTransform="uppercase"
      color="ink"
      {...rest}
    >
      {number !== undefined && <chakra.span color="accentText">{formatNumber(number)}</chakra.span>}
      <chakra.span>{label}</chakra.span>
    </Heading>
  );
};
