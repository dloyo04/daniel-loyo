/**
 * Static model of the hero wiring diagram: the full stack drawn as one
 * schematic. Nodes and edges are layout independent (ids, kinds, signal
 * colors); each responsive layout places them on its own grid in cell units,
 * so 1 grid unit always equals one cell of the page's visible grid.
 *
 * Ids are stable on purpose: later tasks attach per-node content and drive
 * the scroll-linked current (node activation, stroke-dashoffset) by id.
 */

export type DiagramNodeId =
  | "web"
  | "mobile"
  | "api"
  | "data"
  | "erp"
  | "kotlin"
  | "go"
  | "python"
  | "terminal";

/** `layer`: a stack layer; `language`: a language sub-node; `terminal`: where the circuit ends (actions). */
export type DiagramNodeKind = "layer" | "language" | "terminal";

/** Connector colors of the schematic: hazard red carries the main current. */
export type DiagramSignal = "hazard" | "amber" | "cobalt";

export type DiagramEdgeId =
  | "web-api"
  | "mobile-api"
  | "api-data"
  | "data-erp"
  | "erp-terminal"
  | "mobile-kotlin"
  | "api-go"
  | "api-python";

/** Hero layouts (`narrow`, `medium`, `wide`) and scroll sequence layouts (`strip`, `stage`). */
export type DiagramLayoutId = "narrow" | "medium" | "wide" | "strip" | "stage";

/** A point on the diagram grid, in cells from the diagram's top-left corner. */
export interface GridPoint {
  col: number;
  row: number;
}

/** Where a node's label sits: above-right, right, left, centered below, or centered above. */
export type LabelPlacement = "ne" | "e" | "w" | "s" | "n";

/** A node of the schematic; its visible label is localized (`DiagramStrings.nodes` in `UIComponents/i18n`). */
export interface DiagramNode {
  id: DiagramNodeId;
  kind: DiagramNodeKind;
}

export interface DiagramEdge {
  id: DiagramEdgeId;
  from: DiagramNodeId;
  to: DiagramNodeId;
  signal: DiagramSignal;
}

export interface NodePlacement {
  at: GridPoint;
  label?: LabelPlacement;
  /** Overrides the layout's `labelLift` for this node's above-right label. */
  labelLift?: number;
  /**
   * Moves a linked node's square hit target up (negative) or down, in cells,
   * so two nodes one row apart split the space between them instead of
   * overlapping. Only used with `hitSize`.
   */
  hitShift?: number;
}

export interface DiagramLayout {
  id: DiagramLayoutId;
  /** Diagram size in grid cells. */
  cols: number;
  rows: number;
  /** SVG user units per grid cell (the viewBox scale). */
  unit: number;
  /** Stroke width and type sizes, in SVG user units. */
  stroke: number;
  labelSize: { layer: number; language: number };
  /** Node radius per kind, as a fraction of `unit`. */
  radius: Record<DiagramNodeKind, number>;
  /** Sets every label in the mono face (compact layouts where the wide display face does not fit). */
  monoLabels?: boolean;
  /** Height of an above-right (`ne`) label's baseline over its node, as a fraction of `unit` (default 0.3). */
  labelLift?: number;
  /**
   * Side of a linked node's square hit target, in cells. Set where the drawing
   * is scaled down (the strip) so every node link stays at least 24 CSS px
   * square; without it the hit target is a circle just past the node.
   */
  hitSize?: number;
  nodes: Record<DiagramNodeId, NodePlacement>;
  /** Bend points between `from` and `to`; every segment must be horizontal or vertical. */
  routes: Record<DiagramEdgeId, GridPoint[]>;
  /** The terminal's action group: grows to the right of the terminal node (hero layouts only). */
  actions?: { direction: "row" | "column" };
}

export const diagramNodes: DiagramNode[] = [
  { id: "web", kind: "layer" },
  { id: "mobile", kind: "layer" },
  { id: "api", kind: "layer" },
  { id: "data", kind: "layer" },
  { id: "erp", kind: "layer" },
  { id: "kotlin", kind: "language" },
  { id: "go", kind: "language" },
  { id: "python", kind: "language" },
  { id: "terminal", kind: "terminal" },
];

/**
 * Main current in hazard red: web and mobile both feed the API, then data,
 * ERP and the terminal. Mobile's language branch in amber; backend languages
 * in cobalt.
 */
export const diagramEdges: DiagramEdge[] = [
  { id: "web-api", from: "web", to: "api", signal: "hazard" },
  { id: "mobile-api", from: "mobile", to: "api", signal: "hazard" },
  { id: "api-data", from: "api", to: "data", signal: "hazard" },
  { id: "data-erp", from: "data", to: "erp", signal: "hazard" },
  { id: "erp-terminal", from: "erp", to: "terminal", signal: "hazard" },
  { id: "mobile-kotlin", from: "mobile", to: "kotlin", signal: "amber" },
  { id: "api-go", from: "api", to: "go", signal: "cobalt" },
  { id: "api-python", from: "api", to: "python", signal: "cobalt" },
];

/** Node sizes of the hero (the chosen sketch: r = 22 at a 60 unit cell, 6 unit strokes). */
const HERO_RADIUS: Record<DiagramNodeKind, number> = { layer: 0.37, language: 0.25, terminal: 0.3 };

/**
 * Phones: the circuit re-laid as a column, 10 cells wide. Web comes down the
 * left edge and mobile in from the top, both into the API; the main current
 * then runs right to data and back under it to ERP and the terminal. The
 * scroll sequence draws this same geometry (the `strip` and `stage` layouts).
 */
const narrow: DiagramLayout = {
  id: "narrow",
  cols: 10,
  rows: 16,
  unit: 32,
  stroke: 4,
  labelSize: { layer: 14, language: 13 },
  radius: HERO_RADIUS,
  nodes: {
    web: { at: { col: 1, row: 1 }, label: "ne" },
    mobile: { at: { col: 6, row: 3 }, label: "ne" },
    kotlin: { at: { col: 8, row: 4 }, label: "s" },
    api: { at: { col: 3, row: 6 }, label: "ne" },
    go: { at: { col: 5, row: 8 }, label: "e" },
    python: { at: { col: 5, row: 9 }, label: "e" },
    data: { at: { col: 7, row: 6 }, label: "e" },
    erp: { at: { col: 4, row: 11 }, label: "n" },
    terminal: { at: { col: 4, row: 14 } },
  },
  routes: {
    "web-api": [{ col: 1, row: 6 }],
    "mobile-api": [{ col: 3, row: 3 }],
    "api-data": [],
    "data-erp": [{ col: 7, row: 11 }],
    "erp-terminal": [],
    "mobile-kotlin": [{ col: 8, row: 3 }],
    "api-go": [{ col: 3, row: 8 }],
    "api-python": [{ col: 3, row: 9 }],
  },
  actions: { direction: "column" },
};

/** Tablets and small laptops: the desktop staircase compressed to 16 cells. */
const medium: DiagramLayout = {
  id: "medium",
  cols: 16,
  rows: 8,
  unit: 60,
  stroke: 6,
  labelSize: { layer: 22, language: 20 },
  radius: HERO_RADIUS,
  nodes: {
    web: { at: { col: 1, row: 1 }, label: "ne" },
    mobile: { at: { col: 1, row: 4 }, label: "ne" },
    api: { at: { col: 4, row: 4 }, label: "ne" },
    data: { at: { col: 9, row: 4 }, label: "e" },
    erp: { at: { col: 12, row: 1 }, label: "ne" },
    terminal: { at: { col: 12, row: 6 } },
    kotlin: { at: { col: 2, row: 6 }, label: "s" },
    go: { at: { col: 6, row: 5 }, label: "e" },
    python: { at: { col: 6, row: 7 }, label: "e" },
  },
  routes: {
    "web-api": [{ col: 4, row: 1 }],
    "mobile-api": [],
    "api-data": [],
    "data-erp": [{ col: 9, row: 1 }],
    "erp-terminal": [],
    "mobile-kotlin": [{ col: 1, row: 6 }],
    "api-go": [{ col: 4, row: 5 }],
    "api-python": [{ col: 4, row: 7 }],
  },
  actions: { direction: "column" },
};

/** Desktop (>= 1280px): the full staircase across the 20-cell frame. */
const wide: DiagramLayout = {
  id: "wide",
  cols: 20,
  rows: 8,
  unit: 60,
  stroke: 6,
  labelSize: { layer: 22, language: 18 },
  radius: HERO_RADIUS,
  nodes: {
    web: { at: { col: 1, row: 1 }, label: "ne" },
    mobile: { at: { col: 1, row: 4 }, label: "ne" },
    api: { at: { col: 5, row: 4 }, label: "ne" },
    data: { at: { col: 11, row: 4 }, label: "e" },
    erp: { at: { col: 15, row: 1 }, label: "ne" },
    terminal: { at: { col: 15, row: 6 }, label: "e" },
    kotlin: { at: { col: 3, row: 6 }, label: "s" },
    go: { at: { col: 7, row: 5 }, label: "e" },
    python: { at: { col: 7, row: 7 }, label: "e" },
  },
  routes: {
    "web-api": [{ col: 5, row: 1 }],
    "mobile-api": [],
    "api-data": [],
    "data-erp": [{ col: 11, row: 1 }],
    "erp-terminal": [],
    "mobile-kotlin": [{ col: 1, row: 6 }],
    "api-go": [{ col: 5, row: 5 }],
    "api-python": [{ col: 5, row: 7 }],
  },
  actions: { direction: "column" },
};

/**
 * Scroll sequence, phones and tablets: the phone hero's own drawing (same node
 * positions, order and routes), shown as a scaled inset beside the layer
 * readout. Strokes, nodes and mono labels are drawn larger in user units so
 * they stay legible at that scale: the inset is about half the user-unit size
 * on a phone (16 rows in min(16rem, 30svh)), so 23-unit labels render near
 * 11 CSS px and 1.6-cell hit targets near 25 CSS px.
 */
const strip: DiagramLayout = {
  ...narrow,
  id: "strip",
  stroke: 7,
  labelSize: { layer: 23, language: 23 },
  radius: { layer: 0.36, language: 0.27, terminal: 0.32 },
  monoLabels: true,
  // Lifted clear of the node beside API (data) at these label sizes.
  labelLift: 0.42,
  hitSize: 1.6,
  nodes: {
    ...narrow.nodes,
    // At strip label sizes KOTLIN's label goes into the open cells on its left, and
    // API's label rises, so neither crowds the other or the DATA node.
    kotlin: { ...narrow.nodes.kotlin, label: "w" },
    api: { ...narrow.nodes.api, labelLift: 0.6 },
    // GO and PYTHON sit one row apart: each hit target takes its own side of the gap.
    go: { ...narrow.nodes.go, hitShift: -0.3 },
    python: { ...narrow.nodes.python, hitShift: 0.3 },
  },
  actions: undefined,
};

/**
 * Scroll sequence, desktop: the same portrait drawing scaled up to fill the
 * stage's left column (the landscape staircase would only fill a strip of
 * it). Strokes, nodes and labels are heavier than the hero's.
 */
const stage: DiagramLayout = {
  ...narrow,
  id: "stage",
  unit: 60,
  stroke: 9,
  labelSize: { layer: 24, language: 20 },
  radius: { layer: 0.4, language: 0.28, terminal: 0.32 },
  actions: undefined,
};

export const diagramLayouts: Record<DiagramLayoutId, DiagramLayout> = { narrow, medium, wide, strip, stage };

/** Full point list of an edge in a layout: from node, bend points, to node. */
export const edgePoints = (layout: DiagramLayout, edge: DiagramEdge): GridPoint[] => [
  layout.nodes[edge.from].at,
  ...layout.routes[edge.id],
  layout.nodes[edge.to].at,
];

/** Edges touching a node, e.g. to light its connectors when it activates. */
export const edgesOf = (nodeId: DiagramNodeId): DiagramEdge[] =>
  diagramEdges.filter((edge) => edge.from === nodeId || edge.to === nodeId);

/** Signal color a node lights up in: the color of the current that reaches it (hazard at the source). */
export const nodeSignal = (nodeId: DiagramNodeId): DiagramSignal =>
  diagramEdges.find((edge) => edge.to === nodeId)?.signal ?? "hazard";

/** Source nodes: no connector feeds them (web and mobile). */
export const sourceNodes: DiagramNodeId[] = diagramNodes
  .map((node) => node.id)
  .filter((id) => !diagramEdges.some((edge) => edge.to === id));

/** Hops from the nearest source node along the current; times the current's travel. */
export const nodeDepth: Record<DiagramNodeId, number> = (() => {
  const depth = Object.fromEntries(sourceNodes.map((id) => [id, 0])) as Record<DiagramNodeId, number>;
  const queue: DiagramNodeId[] = [...sourceNodes];
  while (queue.length > 0) {
    const current = queue.shift() as DiagramNodeId;
    for (const edge of diagramEdges) {
      if (edge.from === current && depth[edge.to] === undefined) {
        depth[edge.to] = depth[current] + 1;
        queue.push(edge.to);
      }
    }
  }
  return depth;
})();

// Guard the schematic grammar in development: connectors are orthogonal only.
if (process.env.NODE_ENV !== "production") {
  for (const layout of Object.values(diagramLayouts)) {
    for (const edge of diagramEdges) {
      const points = edgePoints(layout, edge);
      points.slice(1).forEach((point, index) => {
        const previous = points[index];
        if (point.col !== previous.col && point.row !== previous.row) {
          throw new Error(`Wiring diagram: edge "${edge.id}" has a diagonal segment in layout "${layout.id}".`);
        }
      });
    }
  }
}
