"use client";

import { Box, chakra } from "@chakra-ui/react";
import type { ReactNode, SVGProps } from "react";
import {
  diagramDescription,
  diagramEdges,
  diagramLayouts,
  diagramNodes,
  edgePoints,
  type DiagramLayout,
  type DiagramLayoutId,
  type DiagramNode,
  type DiagramSignal,
  type GridPoint,
  type LabelPlacement,
} from "./wiringDiagram.data";

/** Theme token as a CSS variable, for plain SVG attributes (e.g. "signal.amber"). */
const tokenVar = (category: "colors" | "fonts", token: string) =>
  `var(--chakra-${category}-${token.replace(".", "-")})`;

const signalColor: Record<DiagramSignal, string> = {
  hazard: tokenVar("colors", "accent"),
  amber: tokenVar("colors", "signal.amber"),
  cobalt: tokenVar("colors", "signal.cobalt"),
};

const ink = tokenVar("colors", "ink");
const ground = tokenVar("colors", "ground");

/** Each layout owns one breakpoint band; the frame width (`--frame-cols` in theme.ts) matches its `cols`. */
const layoutDisplay: Record<DiagramLayoutId, Record<string, string>> = {
  narrow: { base: "block", md: "none" },
  medium: { base: "none", md: "block", xl: "none" },
  wide: { base: "none", xl: "block" },
};

const toPath = (points: GridPoint[], unit: number) =>
  points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.col * unit} ${point.row * unit}`)
    .join(" ");

const nodeRadius = (node: DiagramNode, unit: number) => {
  if (node.kind === "layer") return unit * 0.3;
  if (node.kind === "language") return unit * 0.2;
  return unit * 0.26;
};

const NodeMark = ({ node, layout }: { node: DiagramNode; layout: DiagramLayout }) => {
  const { at, label } = layout.nodes[node.id];
  const { unit } = layout;
  const cx = at.col * unit;
  const cy = at.row * unit;
  const r = nodeRadius(node, unit);

  if (node.kind === "terminal") {
    // A jack: paper ring with an ink core, where the circuit meets the actions.
    return (
      <g data-node={node.id} data-kind={node.kind}>
        <circle cx={cx} cy={cy} r={r} strokeWidth={layout.stroke * 0.8} style={{ fill: ground, stroke: ink }} />
        <circle cx={cx} cy={cy} r={unit * 0.09} style={{ fill: ink }} />
      </g>
    );
  }

  const isLayer = node.kind === "layer";
  const fontSize = isLayer ? layout.labelSize.layer : layout.labelSize.language;
  const labelPositions: Record<LabelPlacement, SVGProps<SVGTextElement>> = {
    ne: { x: cx + unit * 0.4, y: cy - unit * 0.3 },
    e: { x: cx + r + unit * 0.22, y: cy, dominantBaseline: "central" },
    s: { x: cx, y: cy + r + unit * 0.12 + fontSize * 0.8, textAnchor: "middle" },
  };
  const labelProps = labelPositions[label ?? "e"];

  return (
    <g data-node={node.id} data-kind={node.kind}>
      <circle cx={cx} cy={cy} r={r} style={{ fill: ink }} />
      {/* Theme values go through `style`: SVG presentation attributes do not resolve var(). */}
      <text
        {...labelProps}
        style={{
          fill: ink,
          fontFamily: tokenVar("fonts", isLayer ? "heading" : "mono"),
          fontSize: `${fontSize}px`,
          letterSpacing: isLayer ? "0.12em" : "0.18em",
        }}
      >
        {node.label}
      </text>
    </g>
  );
};

const DiagramSvg = ({ layout }: { layout: DiagramLayout }) => {
  const { unit } = layout;
  const titleId = `wiring-diagram-${layout.id}-title`;

  return (
    <chakra.svg
      viewBox={`0 0 ${layout.cols * unit} ${layout.rows * unit}`}
      width="100%"
      height="auto"
      overflow="visible"
      display={layoutDisplay[layout.id]}
      role="img"
      aria-labelledby={titleId}
      data-layout={layout.id}
    >
      <title id={titleId}>{diagramDescription}</title>
      <g fill="none" strokeWidth={layout.stroke} strokeLinejoin="miter" strokeLinecap="square">
        {diagramEdges.map((edge) => (
          <path
            key={edge.id}
            d={toPath(edgePoints(layout, edge), unit)}
            style={{ stroke: signalColor[edge.signal] }}
            // Normalized length: a later scroll sequence animates the current
            // with stroke-dasharray / stroke-dashoffset between 0 and 1.
            pathLength={1}
            data-edge={edge.id}
            data-from={edge.from}
            data-to={edge.to}
            data-signal={edge.signal}
          />
        ))}
      </g>
      <g>
        {diagramNodes.map((node) => (
          <NodeMark key={node.id} node={node} layout={layout} />
        ))}
      </g>
    </chakra.svg>
  );
};

/** Places the slot just right of the terminal node, on the terminal's row, per layout. */
const terminalSlotPosition = (layout: DiagramLayout) => {
  const { at } = layout.nodes.terminal;
  return {
    left: `calc(var(--grid-cell) * ${at.col + 0.5})`,
    top: `calc(var(--grid-cell) * ${at.row})`,
    flexDirection: layout.actions.direction,
  };
};

export interface WiringDiagramProps {
  /** Content wired to the circuit's terminal node (the primary actions). */
  terminalSlot?: ReactNode;
}

/**
 * The stack drawn as one orthogonal wiring schematic. It renders one SVG per
 * responsive layout (only the active one is displayed), so the circuit is
 * re-laid on the grid instead of being shrunk on narrow screens.
 */
export const WiringDiagram = ({ terminalSlot }: WiringDiagramProps) => {
  const { narrow, medium, wide } = diagramLayouts;
  const slot = {
    narrow: terminalSlotPosition(narrow),
    medium: terminalSlotPosition(medium),
    wide: terminalSlotPosition(wide),
  };

  return (
    <Box position="relative" width="full">
      <DiagramSvg layout={narrow} />
      <DiagramSvg layout={medium} />
      <DiagramSvg layout={wide} />
      {terminalSlot && (
        <Box
          position="absolute"
          display="flex"
          alignItems="flex-start"
          gap="2"
          transform="translateY(-50%)"
          left={{ base: slot.narrow.left, md: slot.medium.left, xl: slot.wide.left }}
          top={{ base: slot.narrow.top, md: slot.medium.top, xl: slot.wide.top }}
          flexDirection={{
            base: slot.narrow.flexDirection,
            md: slot.medium.flexDirection,
            xl: slot.wide.flexDirection,
          }}
        >
          {terminalSlot}
        </Box>
      )}
    </Box>
  );
};
