import { Box, type BoxProps } from "@chakra-ui/react";
import { SectionHeader } from "./SectionHeader";

export interface PanelProps extends BoxProps {
  /** Header sequence number, e.g. 1 -> "01". Only shown with a label. */
  number?: number | string;
  /** Header label in tracked caps, e.g. "Perfil". */
  label?: string;
  headingAs?: "h2" | "h3" | "h4";
  /** Draws the corner brackets in hazard red to mark the active panel. */
  accent?: boolean;
}

const BRACKET_SIZE = "14px";
const BRACKET_STROKE = "2px";
const BRACKET_OFFSET = "-1px";

const corners: BoxProps[] = [
  { top: BRACKET_OFFSET, left: BRACKET_OFFSET, borderTopWidth: BRACKET_STROKE, borderLeftWidth: BRACKET_STROKE },
  { top: BRACKET_OFFSET, right: BRACKET_OFFSET, borderTopWidth: BRACKET_STROKE, borderRightWidth: BRACKET_STROKE },
  { bottom: BRACKET_OFFSET, left: BRACKET_OFFSET, borderBottomWidth: BRACKET_STROKE, borderLeftWidth: BRACKET_STROKE },
  { bottom: BRACKET_OFFSET, right: BRACKET_OFFSET, borderBottomWidth: BRACKET_STROKE, borderRightWidth: BRACKET_STROKE },
];

/**
 * Thin ink-ruled frame with corner brackets and an optional numbered header.
 * Renders a <section> when it has a header, otherwise a <div>.
 */
export const Panel = ({
  number,
  label,
  headingAs = "h2",
  accent = false,
  as,
  children,
  ...rest
}: PanelProps) => {
  return (
    <Box
      as={as ?? (label ? "section" : "div")}
      position="relative"
      borderWidth="1px"
      borderStyle="solid"
      borderColor="ink"
      bg="ground"
      p={{ base: "5", md: "6" }}
      {...rest}
    >
      {corners.map((corner, index) => (
        <Box
          key={index}
          aria-hidden="true"
          position="absolute"
          boxSize={BRACKET_SIZE}
          borderWidth="0"
          borderStyle="solid"
          borderColor={accent ? "accent" : "ink"}
          pointerEvents="none"
          {...corner}
        />
      ))}
      {label && <SectionHeader number={number} label={label} as={headingAs} mb={{ base: "5", md: "6" }} />}
      {children}
    </Box>
  );
};
