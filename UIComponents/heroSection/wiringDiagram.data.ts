/**
 * Static model of the wiring diagram: the full stack drawn as one schematic.
 * Nodes and edges are layout independent (ids, kinds, signal colors); each
 * responsive layout places them on an orthogonal grid in cell units.
 */

export type DiagramNodeId =
  | "web"
  | "react"
  | "nextjs"
  | "mobile"
  | "kotlin"
  | "ktor"
  | "kmp"
  | "sqldelight"
  | "sqlite"
  | "offline"
  | "api"
  | "go"
  | "python"
  | "javascript"
  | "aws"
  | "lambdas"
  | "glue"
  | "s3"
  | "microservices"
  | "data"
  | "erp"
  | "sap"
  | "softland"
  | "terminal";

/** `layer`: a stack layer; `language`: a sub-node; `terminal`: where the circuit ends (contact). */
export type DiagramNodeKind = "layer" | "language" | "terminal";

/** Connector colors of the schematic: hazard red carries the main current. */
export type DiagramSignal = "hazard" | "amber" | "cobalt";

export type DiagramEdgeId =
  | "web-api"
  | "mobile-api"
  | "api-aws"
  | "aws-data"
  | "data-erp"
  | "erp-terminal"
  | "web-react"
  | "web-nextjs"
  | "mobile-kotlin"
  | "mobile-ktor"
  | "mobile-kmp"
  | "mobile-sqldelight"
  | "mobile-sqlite"
  | "mobile-offline"
  | "api-go"
  | "api-python"
  | "api-javascript"
  | "aws-lambdas"
  | "aws-glue"
  | "aws-s3"
  | "aws-microservices"
  | "erp-sap"
  | "erp-softland";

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
  /** Optional scale multiplier over the kind's radius (e.g. a larger Mobile hub). */
  radiusScale?: number;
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
  /** Moves a linked node's square hit target up (negative) or down, in cells. */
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
  /** Side of a linked node's square hit target, in cells. */
  hitSize?: number;
  nodes: Record<DiagramNodeId, NodePlacement>;
  /** Bend points between `from` and `to`; every segment must be horizontal or vertical. */
  routes: Record<DiagramEdgeId, GridPoint[]>;
  /** The terminal's action group (unused in sequence layouts). */
  actions?: { direction: "row" | "column" };
}

export const diagramNodes: DiagramNode[] = [
  { id: "web", kind: "layer" },
  { id: "react", kind: "language" },
  { id: "nextjs", kind: "language" },
  { id: "mobile", kind: "layer", radiusScale: 1.32 },
  { id: "kotlin", kind: "language" },
  { id: "ktor", kind: "language" },
  { id: "kmp", kind: "language" },
  { id: "sqldelight", kind: "language" },
  { id: "sqlite", kind: "language" },
  { id: "offline", kind: "language" },
  { id: "api", kind: "layer" },
  { id: "go", kind: "language" },
  { id: "python", kind: "language" },
  { id: "javascript", kind: "language" },
  { id: "aws", kind: "layer" },
  { id: "lambdas", kind: "language" },
  { id: "glue", kind: "language" },
  { id: "s3", kind: "language" },
  { id: "microservices", kind: "language" },
  { id: "data", kind: "layer" },
  { id: "erp", kind: "layer" },
  { id: "sap", kind: "language" },
  { id: "softland", kind: "language" },
  { id: "terminal", kind: "terminal" },
];

/**
 * Main current in hazard red: Web and Mobile feed API, API feeds AWS, AWS
 * feeds Data, Data feeds ERP, and ERP closes at the terminal.
 */
export const diagramEdges: DiagramEdge[] = [
  { id: "web-api", from: "web", to: "api", signal: "hazard" },
  { id: "mobile-api", from: "mobile", to: "api", signal: "hazard" },
  { id: "api-aws", from: "api", to: "aws", signal: "hazard" },
  { id: "aws-data", from: "aws", to: "data", signal: "hazard" },
  { id: "data-erp", from: "data", to: "erp", signal: "hazard" },
  { id: "erp-terminal", from: "erp", to: "terminal", signal: "hazard" },
  { id: "web-react", from: "web", to: "react", signal: "cobalt" },
  { id: "web-nextjs", from: "web", to: "nextjs", signal: "cobalt" },
  { id: "mobile-kotlin", from: "mobile", to: "kotlin", signal: "amber" },
  { id: "mobile-ktor", from: "mobile", to: "ktor", signal: "amber" },
  { id: "mobile-kmp", from: "mobile", to: "kmp", signal: "amber" },
  { id: "mobile-sqldelight", from: "mobile", to: "sqldelight", signal: "amber" },
  { id: "mobile-sqlite", from: "mobile", to: "sqlite", signal: "amber" },
  { id: "mobile-offline", from: "mobile", to: "offline", signal: "amber" },
  { id: "api-go", from: "api", to: "go", signal: "cobalt" },
  { id: "api-python", from: "api", to: "python", signal: "cobalt" },
  { id: "api-javascript", from: "api", to: "javascript", signal: "cobalt" },
  { id: "aws-lambdas", from: "aws", to: "lambdas", signal: "amber" },
  { id: "aws-glue", from: "aws", to: "glue", signal: "amber" },
  { id: "aws-s3", from: "aws", to: "s3", signal: "amber" },
  { id: "aws-microservices", from: "aws", to: "microservices", signal: "amber" },
  { id: "erp-sap", from: "erp", to: "sap", signal: "hazard" },
  { id: "erp-softland", from: "erp", to: "softland", signal: "hazard" },
];

const HERO_RADIUS: Record<DiagramNodeKind, number> = { layer: 0.36, language: 0.22, terminal: 0.3 };

/**
 * Base portrait circuit (14 x 22 cells): Web top-left, a larger Mobile hub
 * offset to the right with its 6 offline-first sub-nodes, API and AWS as
 * separate nodes feeding Data, ERP (with SAP and Softland), and Contact.
 */
const narrow: DiagramLayout = {
  id: "narrow",
  cols: 15,
  rows: 22,
  unit: 32,
  stroke: 4,
  labelSize: { layer: 16, language: 14 },
  radius: HERO_RADIUS,
  nodes: {
    web: { at: { col: 1, row: 1 }, label: "ne" },
    react: { at: { col: 3, row: 2 }, label: "e" },
    nextjs: { at: { col: 3, row: 3 }, label: "e" },

    mobile: { at: { col: 8, row: 2 }, label: "n" },
    kotlin: { at: { col: 10, row: 2 }, label: "e" },
    ktor: { at: { col: 10, row: 3 }, label: "e" },
    kmp: { at: { col: 10, row: 4 }, label: "e" },
    sqldelight: { at: { col: 10, row: 5 }, label: "e" },
    sqlite: { at: { col: 10, row: 6 }, label: "e" },
    offline: { at: { col: 10, row: 7 }, label: "e" },

    api: { at: { col: 2, row: 8 }, label: "n" },
    go: { at: { col: 4, row: 9 }, label: "e" },
    python: { at: { col: 4, row: 10 }, label: "e" },
    javascript: { at: { col: 4, row: 11 }, label: "e" },

    aws: { at: { col: 8, row: 12 }, label: "n" },
    lambdas: { at: { col: 10, row: 12 }, label: "e" },
    glue: { at: { col: 10, row: 13 }, label: "e" },
    s3: { at: { col: 10, row: 14 }, label: "e" },
    microservices: { at: { col: 10, row: 15 }, label: "e" },

    data: { at: { col: 3, row: 16 }, label: "n" },

    erp: { at: { col: 7, row: 18 }, label: "n" },
    sap: { at: { col: 10, row: 18 }, label: "e" },
    softland: { at: { col: 10, row: 19 }, label: "e" },

    terminal: { at: { col: 7, row: 21 }, label: "e" },
  },
  routes: {
    "web-api": [{ col: 1, row: 8 }],
    "mobile-api": [
      { col: 7, row: 2 },
      { col: 7, row: 8 },
    ],
    "api-aws": [{ col: 2, row: 12 }],
    "aws-data": [{ col: 8, row: 16 }],
    "data-erp": [{ col: 3, row: 18 }],
    "erp-terminal": [],
    "web-react": [{ col: 1, row: 2 }],
    "web-nextjs": [{ col: 1, row: 3 }],
    "mobile-kotlin": [],
    "mobile-ktor": [{ col: 8, row: 3 }],
    "mobile-kmp": [{ col: 8, row: 4 }],
    "mobile-sqldelight": [{ col: 8, row: 5 }],
    "mobile-sqlite": [{ col: 8, row: 6 }],
    "mobile-offline": [{ col: 8, row: 7 }],
    "api-go": [{ col: 2, row: 9 }],
    "api-python": [{ col: 2, row: 10 }],
    "api-javascript": [{ col: 2, row: 11 }],
    "aws-lambdas": [],
    "aws-glue": [{ col: 8, row: 13 }],
    "aws-s3": [{ col: 8, row: 14 }],
    "aws-microservices": [{ col: 8, row: 15 }],
    "erp-sap": [],
    "erp-softland": [{ col: 7, row: 19 }],
  },
};

const medium: DiagramLayout = { ...narrow, id: "medium" };
const wide: DiagramLayout = { ...narrow, id: "wide" };

/** Scroll sequence, phones and tablets: compact mono labels with enlarged hit targets. */
const strip: DiagramLayout = {
  ...narrow,
  id: "strip",
  stroke: 6,
  labelSize: { layer: 23, language: 20 },
  radius: { layer: 0.36, language: 0.24, terminal: 0.32 },
  monoLabels: true,
  labelLift: 0.42,
  hitSize: 1.4,
};

/** Scroll sequence, desktop: fills the left column cleanly at full legibility. */
const stage: DiagramLayout = {
  ...narrow,
  id: "stage",
  unit: 52,
  stroke: 7,
  labelSize: { layer: 26, language: 22 },
  radius: { layer: 0.38, language: 0.24, terminal: 0.32 },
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
