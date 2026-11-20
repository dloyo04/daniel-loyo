"use client";

import { Box, chakra, type BoxProps } from "@chakra-ui/react";

export interface HazardRuleProps extends BoxProps {
  /** Shows the warning-triangle node sitting on the rule. */
  node?: boolean;
  /** Horizontal position of the node along the rule (CSS length or percentage). */
  nodePosition?: string;
  /** Rule thickness. */
  thickness?: string;
  /** Breaks out of the parent container to span the full viewport width. */
  bleed?: boolean;
}

const NODE_HEIGHT = "28px";

/** Authored warning triangle: paper fill, hazard stroke, exclamation mark. */
const WarningNode = ({ left }: { left: string }) => (
  <chakra.svg
    viewBox="0 0 32 28"
    position="absolute"
    top="0"
    left={left}
    transform="translateX(-50%)"
    width="32px"
    height={NODE_HEIGHT}
    overflow="visible"
  >
    {/* Plain SVG children: on chakra.* elements, fill/x/y are read as style
        props, and presentation attributes do not resolve var(). */}
    <path
      d="M16 2 L30 26 H2 Z"
      strokeWidth="2.5"
      strokeLinejoin="miter"
      style={{ fill: "var(--chakra-colors-ground)", stroke: "var(--chakra-colors-accent)" }}
    />
    <rect x="14.75" y="10" width="2.5" height="8.5" style={{ fill: "var(--chakra-colors-accent)" }} />
    <rect x="14.75" y="20.5" width="2.5" height="2.5" style={{ fill: "var(--chakra-colors-accent)" }} />
  </chakra.svg>
);

/**
 * Full-width hazard-red rule, the single accent line of the schematic.
 * Purely decorative, so it is hidden from assistive technology.
 */
export const HazardRule = ({
  node = false,
  nodePosition = "50%",
  thickness = "4px",
  bleed = false,
  ...rest
}: HazardRuleProps) => {
  return (
    <Box
      aria-hidden="true"
      position="relative"
      flexShrink={0}
      height={node ? NODE_HEIGHT : thickness}
      width={bleed ? "100vw" : "full"}
      marginInline={bleed ? "calc(50% - 50vw)" : undefined}
      {...rest}
    >
      <Box
        position="absolute"
        insetInline="0"
        top="50%"
        height={thickness}
        transform="translateY(-50%)"
        bg="accent"
      />
      {node && <WarningNode left={nodePosition} />}
    </Box>
  );
};
