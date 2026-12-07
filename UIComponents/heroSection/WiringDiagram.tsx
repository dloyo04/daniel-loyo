"use client";

import { Box, chakra, type SystemStyleObject } from "@chakra-ui/react";
import type { MouseEvent, ReactNode, SVGProps } from "react";
import type { DiagramStrings } from "../i18n";
import {
  diagramEdges,
  diagramLayouts,
  diagramNodes,
  edgePoints,
  nodeSignal,
  type DiagramEdgeId,
  type DiagramLayout,
  type DiagramLayoutId,
  type DiagramNode,
  type DiagramNodeId,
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
const rule = tokenVar("colors", "rule");
const muted = tokenVar("colors", "muted");

/**
 * Travel time of the current along one connector. The dash advances in
 * discrete steps, so it reads as a signal switching through, not a glide.
 */
export const CURRENT_SLOT_MS = 160;

/** Each layout owns one breakpoint band; the frame width (`--frame-cols` in theme.ts) matches its `cols`. */
const layoutDisplay: Record<DiagramLayoutId, Record<string, string>> = {
  narrow: { base: "block", md: "none" },
  medium: { base: "none", md: "block", xl: "none" },
  wide: { base: "none", xl: "block" },
  strip: { base: "block", lg: "none" },
  stage: { base: "none", lg: "block" },
};

const variantLayouts: Record<WiringDiagramVariant, DiagramLayoutId[]> = {
  hero: ["narrow", "medium", "wide"],
  sequence: ["strip", "stage"],
};

/** Lit state of the circuit, driven by the scroll sequence. */
export interface CircuitState {
  /** Nodes shown at full color; the rest stay dim. */
  lit: readonly DiagramNodeId[];
  /** Connectors carrying current. */
  energized: readonly DiagramEdgeId[];
  /** Milliseconds before an edge or node (by id) switches on, so the current travels in order. */
  delays?: Readonly<Partial<Record<string, number>>>;
}

/** Makes a node a real link to its step in the sequence. */
export interface DiagramNodeLink {
  href: string;
  /** Accessible name of the link. */
  label: string;
}

// Sequence styling. Off is instant (wires, nodes and sub-nodes all clear in
// the step's first frame); on, the dash steps along the connector and nodes
// switch at their delay. Reduced motion drops every transition.
const circuitCss: SystemStyleObject = {
  "& .current": {
    transitionProperty: "stroke-dashoffset",
    transitionDuration: `${CURRENT_SLOT_MS}ms`,
    transitionTimingFunction: "steps(6, end)",
  },
  "& .current[data-on='false']": { transition: "none" },
  "& .node-fill": { transitionProperty: "fill, stroke", transitionDuration: "1ms", transitionTimingFunction: "steps(1, end)" },
  "& [data-lit='false'] .node-fill": { transition: "none" },
  "& .node-link": { cursor: "pointer", outline: "none" },
  "& .node-ring": { opacity: 0, stroke: "ink" },
  "& .node-link:hover .node-ring": { opacity: 1 },
  "& .node-link:focus-visible .node-ring": { opacity: 1, stroke: "accent" },
  "@media (prefers-reduced-motion: reduce)": {
    "& .current, & .node-fill": { transition: "none !important" },
  },
};

const toPath = (points: GridPoint[], unit: number) =>
  points
    .map((point, index) => `${index === 0 ? "M" : "L"}${point.col * unit} ${point.row * unit}`)
    .join(" ");

const nodeRadius = (node: DiagramNode, layout: DiagramLayout) =>
  layout.radius[node.kind] * (node.radiusScale ?? 1) * layout.unit;

interface NodeMarkProps {
  node: DiagramNode;
  /** Localized visible label. */
  label: string;
  layout: DiagramLayout;
  /** Present in the sequence: whether the node is lit and when it switches. */
  lit?: boolean;
  delay?: number;
  link?: DiagramNodeLink;
  onActivate?: (id: DiagramNodeId, event: MouseEvent<Element>) => void;
}

const NodeMark = ({ node, label, layout, lit, delay = 0, link, onActivate }: NodeMarkProps) => {
  const { at, label: placement, labelLift, hitShift = 0 } = layout.nodes[node.id];
  const { unit } = layout;
  const cx = at.col * unit;
  const cy = at.row * unit;
  const r = nodeRadius(node, layout);
  const inCircuit = lit !== undefined;
  const switchStyle = inCircuit ? { transitionDelay: `${delay}ms` } : undefined;
  const isLayer = node.kind === "layer";
  const fontSize = isLayer ? layout.labelSize.layer : layout.labelSize.language;
  const monoLabel = layout.monoLabels || !isLayer;

  const labelPositions: Record<LabelPlacement, SVGProps<SVGTextElement>> = {
    ne: { x: cx + Math.max(unit * 0.4, r + unit * 0.06), y: cy - unit * (labelLift ?? layout.labelLift ?? 0.3) },
    e: { x: cx + r + unit * 0.22, y: cy, dominantBaseline: "central" },
    w: { x: cx - r - unit * 0.22, y: cy, dominantBaseline: "central", textAnchor: "end" },
    s: { x: cx, y: cy + r + unit * 0.12 + fontSize * 0.8, textAnchor: "middle" },
    n: { x: cx, y: cy - r - unit * 0.22, textAnchor: "middle" },
  };

  // The hero's terminal carries no label (the actions sit there); the sequence names it.
  const showLabel = node.kind !== "terminal" || inCircuit;
  const labelText = showLabel && (
    <text
      {...labelPositions[placement ?? "e"]}
      className="node-fill"
      style={{
        fill: ink,
        opacity: inCircuit && !lit ? (isLayer ? 0.88 : 0.78) : 1,
        stroke: ground,
        strokeWidth: "4px",
        strokeLinejoin: "round",
        paintOrder: "stroke",
        fontFamily: tokenVar("fonts", monoLabel ? "mono" : "heading"),
        fontSize: `${fontSize}px`,
        fontWeight: isLayer ? 600 : 600,
        letterSpacing: monoLabel ? "0.08em" : "0.1em",
        ...switchStyle,
      }}
    >
      {label}
    </text>
  );

  const signal = signalColor[nodeSignal(node.id)];
  const activeStroke = inCircuit ? (lit ? signal : rule) : ink;
  const activeFill = inCircuit ? (lit ? signal : ground) : ink;
  const isMajorHub = (node.radiusScale ?? 1) > 1.1;

  const mark =
    node.kind === "terminal" ? (
      // A jack: paper ring with a core, where the circuit meets the actions.
      <g data-node={node.id} data-kind={node.kind} data-lit={inCircuit ? lit : undefined}>
        <circle
          cx={cx}
          cy={cy}
          r={r}
          strokeWidth={layout.stroke * 0.8}
          className="node-fill"
          style={{ fill: ground, stroke: inCircuit && !lit ? rule : ink, ...switchStyle }}
        />
        <circle
          cx={cx}
          cy={cy}
          r={unit * 0.12}
          className="node-fill"
          style={{ fill: inCircuit ? (lit ? signal : rule) : ink, ...switchStyle }}
        />
        {labelText}
      </g>
    ) : node.kind === "layer" ? (
      // Layer hub: precision framed IC module pad (double-ringed for major hubs like Mobile).
      <g data-node={node.id} data-kind={node.kind} data-lit={inCircuit ? lit : undefined}>
        <rect
          x={cx - r}
          y={cy - r}
          width={r * 2}
          height={r * 2}
          strokeWidth={layout.stroke * 0.7}
          className="node-fill"
          style={{ fill: ground, stroke: activeStroke, ...switchStyle }}
        />
        {isMajorHub && (
          <circle
            cx={cx}
            cy={cy}
            r={r * 0.72}
            strokeWidth={Math.max(2, layout.stroke * 0.4)}
            className="node-fill"
            style={{ fill: "none", stroke: activeStroke, ...switchStyle }}
          />
        )}
        <rect
          x={cx - r * 0.42}
          y={cy - r * 0.42}
          width={r * 0.84}
          height={r * 0.84}
          className="node-fill"
          style={{ fill: inCircuit && !lit ? rule : activeFill, ...switchStyle }}
        />
        {labelText}
      </g>
    ) : (
      // Sub-node: circular PCB solder pad with crisp inner pin.
      <g data-node={node.id} data-kind={node.kind} data-lit={inCircuit ? lit : undefined}>
        <circle
          cx={cx}
          cy={cy}
          r={r}
          strokeWidth={layout.stroke * 0.65}
          className="node-fill"
          style={{ fill: activeFill, stroke: activeStroke, ...switchStyle }}
        />
        <circle
          cx={cx}
          cy={cy}
          r={Math.max(2.5, r * 0.32)}
          className="node-fill"
          style={{ fill: ground, ...switchStyle }}
        />
        {labelText}
      </g>
    );

  if (!link) return mark;

  // A real link: works without JS (anchor to the step) and is enhanced by `onActivate`.
  return (
    <a href={link.href} aria-label={link.label} className="node-link" onClick={(event) => onActivate?.(node.id, event)}>
      {layout.hitSize ? (
        // A square target at least 24 CSS px wide where the drawing is scaled down.
        <rect
          x={cx - (layout.hitSize * unit) / 2}
          y={cy + (hitShift - layout.hitSize / 2) * unit}
          width={layout.hitSize * unit}
          height={layout.hitSize * unit}
          className="node-hit"
          style={{ fill: "transparent" }}
        />
      ) : (
        <circle cx={cx} cy={cy} r={Math.max(r + unit * 0.2, unit * 0.5)} style={{ fill: "transparent" }} />
      )}
      <circle
        cx={cx}
        cy={cy}
        r={r + unit * 0.14}
        className="node-ring"
        strokeWidth={Math.max(2, layout.stroke * 0.5)}
        style={{ fill: "none" }}
      />
      {mark}
    </a>
  );
};

interface DiagramSvgProps {
  layout: DiagramLayout;
  title: string;
  nodeLabels: DiagramStrings["nodes"];
  circuit?: CircuitState;
  nodeLinks?: Partial<Record<DiagramNodeId, DiagramNodeLink>>;
  onNodeActivate?: (id: DiagramNodeId, event: MouseEvent<Element>) => void;
}

const DiagramSvg = ({ layout, title, nodeLabels, circuit, nodeLinks, onNodeActivate }: DiagramSvgProps) => {
  const { unit } = layout;
  const titleId = `wiring-diagram-${layout.id}-title`;
  const lit = new Set(circuit?.lit);
  const energized = new Set(circuit?.energized);
  const delays = circuit?.delays ?? {};

  return (
    <chakra.svg
      viewBox={`0 0 ${layout.cols * unit} ${layout.rows * unit}`}
      width="100%"
      height="auto"
      overflow="visible"
      display={layoutDisplay[layout.id]}
      // With node links inside, the diagram is a group of controls, not a flat image.
      role={nodeLinks ? "group" : "img"}
      aria-labelledby={titleId}
      data-layout={layout.id}
      css={circuit ? circuitCss : undefined}
    >
      <title id={titleId}>{title}</title>
      <g fill="none" strokeWidth={layout.stroke} strokeLinejoin="miter" strokeLinecap="square">
        {layout.junctions?.map((point, index) => (
          <circle
            key={`junction-${index}`}
            cx={point.col * unit}
            cy={point.row * unit}
            r={layout.stroke * 0.85}
            style={{ fill: rule, stroke: "none" }}
          />
        ))}
        {diagramEdges.map((edge) => {
          const d = toPath(edgePoints(layout, edge), unit);
          const dataProps = {
            "data-edge": edge.id,
            "data-from": edge.from,
            "data-to": edge.to,
            "data-signal": edge.signal,
          };

          if (!circuit) {
            return (
              <path
                key={edge.id}
                d={d}
                style={{ stroke: signalColor[edge.signal] }}
                // Normalized length, so the sequence variant can animate the
                // current with stroke-dasharray / stroke-dashoffset between 0 and 1.
                pathLength={1}
                {...dataProps}
              />
            );
          }

          const on = energized.has(edge.id);
          return (
            <g key={edge.id}>
              {/* Dim rule: the wire without current. */}
              <path d={d} style={{ stroke: rule }} />
              {/* The current: one dash as long as the wire, pushed in from `from` towards `to`. */}
              <path
                d={d}
                pathLength={1}
                strokeDasharray="1 1"
                strokeLinecap="butt"
                className="current"
                data-on={on}
                style={{
                  stroke: signalColor[edge.signal],
                  strokeDashoffset: on ? 0 : 1,
                  transitionDelay: `${on ? (delays[edge.id] ?? 0) : 0}ms`,
                }}
                {...dataProps}
              />
            </g>
          );
        })}
      </g>
      <g>
        {diagramNodes.map((node) => (
          <NodeMark
            key={node.id}
            node={node}
            label={nodeLabels[node.id]}
            layout={layout}
            lit={circuit ? lit.has(node.id) : undefined}
            delay={circuit && lit.has(node.id) ? (delays[node.id] ?? 0) : 0}
            link={nodeLinks?.[node.id]}
            onActivate={onNodeActivate}
          />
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
    flexDirection: layout.actions?.direction ?? "row",
  };
};

export type WiringDiagramVariant = "hero" | "sequence";

export interface WiringDiagramProps {
  /** Localized node labels and the diagram's accessible description. */
  labels: DiagramStrings;
  /**
   * `hero`: the full-width circuit in full color (narrow / medium / wide).
   * `sequence`: the compact strip and the stage column, lit by `circuit`.
   */
  variant?: WiringDiagramVariant;
  /** Content wired to the circuit's terminal node (the primary actions, hero only). */
  terminalSlot?: ReactNode;
  /** Lit nodes and energized connectors (sequence). Without it every wire is drawn in full color. */
  circuit?: CircuitState;
  /** Nodes that link to a step of the sequence. */
  nodeLinks?: Partial<Record<DiagramNodeId, DiagramNodeLink>>;
  /** Called when a linked node is activated; may prevent the default anchor jump. */
  onNodeActivate?: (id: DiagramNodeId, event: MouseEvent<Element>) => void;
}

/**
 * The stack drawn as one orthogonal wiring schematic. It renders one SVG per
 * responsive layout (only the active one is displayed), so the circuit is
 * re-laid on the grid instead of being shrunk on narrow screens.
 */
export const WiringDiagram = ({
  labels,
  variant = "hero",
  terminalSlot,
  circuit,
  nodeLinks,
  onNodeActivate,
}: WiringDiagramProps) => {
  const layouts = variantLayouts[variant].map((id) => diagramLayouts[id]);
  const { narrow, medium, wide } = diagramLayouts;
  const slot = {
    narrow: terminalSlotPosition(narrow),
    medium: terminalSlotPosition(medium),
    wide: terminalSlotPosition(wide),
  };

  return (
    <Box position="relative" width="full">
      {layouts.map((layout) => (
        <DiagramSvg
          key={layout.id}
          layout={layout}
          title={labels.description}
          nodeLabels={labels.nodes}
          circuit={circuit}
          nodeLinks={nodeLinks}
          onNodeActivate={onNodeActivate}
        />
      ))}
      {terminalSlot && variant === "hero" && (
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
