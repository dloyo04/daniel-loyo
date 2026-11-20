import { Box, type BoxProps } from "@chakra-ui/react";

/**
 * Content frame snapped to the page's visible grid: `--frame-cols` cells wide
 * and offset by a whole number of cells (see `--frame-offset` in theme.ts), so
 * anything positioned in cell units inside it lands on the grid lines.
 */
export const GridFrame = (props: BoxProps) => {
  return (
    <Box
      width="var(--frame-width)"
      maxWidth="full"
      marginInlineStart="var(--frame-offset)"
      {...props}
    />
  );
};
