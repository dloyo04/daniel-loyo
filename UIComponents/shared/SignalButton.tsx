"use client";

import { Box, chakra, type HTMLChakraProps, type SystemStyleObject } from "@chakra-ui/react";
import type { ReactNode } from "react";

interface SignalButtonOwnProps {
  children: ReactNode;
  /** Trailing glyph, e.g. an arrow icon from react-icons. */
  trailing?: ReactNode;
  /** Shows a stepped blinking block and disables the control while true. */
  loading?: boolean;
  /** Latches the button in its solid (active) state, e.g. a selected toggle. */
  active?: boolean;
}

type SignalButtonAsButton = SignalButtonOwnProps &
  Omit<HTMLChakraProps<"button">, keyof SignalButtonOwnProps> & { href?: undefined };

type SignalButtonAsLink = SignalButtonOwnProps &
  Omit<HTMLChakraProps<"a">, keyof SignalButtonOwnProps> & { href: string };

export type SignalButtonProps = SignalButtonAsButton | SignalButtonAsLink;

const solid: SystemStyleObject = { bg: "ink", color: "ground" };

// Outlined ink rectangle that fills solid on hover, focus and active. State
// changes are instant (no easing) to read as a signal switching on.
const signalStyles: SystemStyleObject = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "3",
  minHeight: "44px",
  paddingInline: "5",
  paddingBlock: "2",
  borderWidth: "1.5px",
  borderStyle: "solid",
  borderColor: "ink",
  borderRadius: "0",
  bg: "transparent",
  color: "ink",
  fontFamily: "mono",
  fontSize: "sm",
  fontWeight: "normal",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  textDecoration: "none",
  lineHeight: "1",
  whiteSpace: "nowrap",
  cursor: "pointer",
  userSelect: "none",
  _hover: solid,
  _active: solid,
  "&[data-active]": solid,
  _focusVisible: {
    ...solid,
    outline: "2px solid",
    outlineColor: "accent",
    outlineOffset: "3px",
  },
  _disabled: {
    cursor: "not-allowed",
    borderStyle: "dashed",
    borderColor: "muted",
    color: "muted",
    bg: "transparent",
  },
};

const LoadingBlock = () => (
  <Box
    as="span"
    aria-hidden="true"
    display="inline-block"
    boxSize="0.6em"
    bg="currentColor"
    animation="signalBlink 1s steps(1, end) infinite"
    _motionReduce={{ animation: "none" }}
  />
);

/** Signal button in the schematic grammar; renders an <a> when given `href`. */
export const SignalButton = (props: SignalButtonProps) => {
  if (props.href !== undefined) {
    const { children, trailing, loading = false, active = false, ...rest } = props;
    return (
      <chakra.a
        css={signalStyles}
        data-active={active || undefined}
        aria-busy={loading || undefined}
        {...rest}
      >
        <span>{children}</span>
        {loading ? <LoadingBlock /> : trailing}
      </chakra.a>
    );
  }

  const { children, trailing, loading = false, active = false, type = "button", disabled, ...rest } = props;
  return (
    <chakra.button
      css={signalStyles}
      type={type}
      disabled={disabled || loading}
      data-active={active || undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      <span>{children}</span>
      {loading ? <LoadingBlock /> : trailing}
    </chakra.button>
  );
};
