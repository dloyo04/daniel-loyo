/**
 * Static model of the wiring diagram: a true two-column electronic schematic
 * on a 17 x 17 modular grid. Main layers act as IC/bus hubs with sub-nodes
 * fanning out symmetrically around them (no cramped vertical combs).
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

/** `layer`: a stack layer hub; `language`: a sub-node pad; `terminal`: where the circuit ends (contact). */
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

/** Layouts for responsive rendering (`strip` on mobile/tablet, `stage` on desktop). */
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
  /** Solder-pad junction dots drawn where multiple traces split or merge. */
  junctions?: GridPoint[];
  /** Unused in sequence layouts; kept for type compatibility. */
  actions?: { direction: "row" | "column" };
}

export const diagramNodes: DiagramNode[] = [
  { id: "web", kind: "layer" },
  { id: "react", kind: "language" },
  { id: "nextjs", kind: "language" },
  { id: "mobile", kind: "layer", radiusScale: 1.38 },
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
 * feeds Data, Data feeds ERP, and ERP closes at the Contact terminal.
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

const BASE_RADIUS: Record<DiagramNodeKind, number> = { layer: 0.42, language: 0.24, terminal: 0.36 };

/**
 * 17 x 17 PCB schematic layout:
 * - Top-left: WEB · FRONT branching symmetrically to REACT.JS and NEXT.JS.
 * - Top-right: Large MÓVIL hub radiating KOTLIN, KMP, KTOR, SQLITE, SQLDELIGHT, OFFLINE-FIRST.
 * - Mid-left: API branching symmetrically to GO, PYTHON, JAVASCRIPT.
 * - Mid-right: AWS radiating LAMBDAS, S3, GLUE, MICROSERVICIOS.
 * - Bottom: DATOS -> ERP (SAP, SOFTLAND) -> CONTACTO terminal.
 */
const narrow: DiagramLayout = {
  id: "narrow",
  cols: 17,
  rows: 17,
  unit: 44,
  stroke: 4,
  labelSize: { layer: 18, language: 14 },
  radius: BASE_RADIUS,
  nodes: {
    web: { at: { col: 3, row: 2 }, label: "n" },
    react: { at: { col: 1, row: 4 }, label: "s" },
    nextjs: { at: { col: 5, row: 4 }, label: "s" },

    mobile: { at: { col: 11, row: 3 }, label: "n" },
    kotlin: { at: { col: 8, row: 1 }, label: "n" },
    kmp: { at: { col: 14, row: 1 }, label: "n" },
    ktor: { at: { col: 14, row: 3 }, label: "e" },
    sqlite: { at: { col: 9, row: 5 }, label: "s" },
    sqldelight: { at: { col: 13, row: 5 }, label: "e" },
    offline: { at: { col: 11, row: 6 }, label: "s" },

    api: { at: { col: 3, row: 8 }, label: "n" },
    go: { at: { col: 1, row: 10 }, label: "s" },
    python: { at: { col: 3, row: 10 }, label: "s" },
    javascript: { at: { col: 5, row: 10 }, label: "s" },

    aws: { at: { col: 12, row: 9 }, label: "n" },
    lambdas: { at: { col: 15, row: 8 }, label: "n" },
    s3: { at: { col: 15, row: 10 }, label: "e" },
    glue: { at: { col: 10, row: 11 }, label: "s" },
    microservices: { at: { col: 14, row: 11 }, label: "s" },

    data: { at: { col: 3, row: 13 }, label: "n" },

    erp: { at: { col: 8, row: 15 }, label: "n" },
    sap: { at: { col: 11, row: 14 }, label: "e" },
    softland: { at: { col: 11, row: 16 }, label: "e" },

    terminal: { at: { col: 15, row: 15 }, label: "s" },
  },
  routes: {
    "web-api": [],
    "mobile-api": [
      { col: 7, row: 3 },
      { col: 7, row: 6 },
      { col: 3, row: 6 },
    ],
    "api-aws": [
      { col: 9, row: 8 },
      { col: 9, row: 9 },
    ],
    "aws-data": [{ col: 12, row: 13 }],
    "data-erp": [{ col: 3, row: 15 }],
    "erp-terminal": [],
    "web-react": [{ col: 1, row: 2 }],
    "web-nextjs": [{ col: 5, row: 2 }],
    "mobile-kotlin": [{ col: 8, row: 3 }],
    "mobile-kmp": [{ col: 14, row: 3 }],
    "mobile-ktor": [],
    "mobile-sqlite": [{ col: 11, row: 5 }],
    "mobile-sqldelight": [{ col: 11, row: 5 }],
    "mobile-offline": [],
    "api-go": [{ col: 1, row: 8 }],
    "api-python": [],
    "api-javascript": [{ col: 5, row: 8 }],
    "aws-lambdas": [{ col: 15, row: 9 }],
    "aws-s3": [{ col: 15, row: 9 }],
    "aws-glue": [{ col: 10, row: 9 }],
    "aws-microservices": [{ col: 14, row: 9 }],
    "erp-sap": [
      { col: 10, row: 15 },
      { col: 10, row: 14 },
    ],
    "erp-softland": [
      { col: 10, row: 15 },
      { col: 10, row: 16 },
    ],
  },
  junctions: [
    { col: 3, row: 6 },
    { col: 11, row: 5 },
    { col: 15, row: 9 },
    { col: 10, row: 15 },
  ],
};

const medium: DiagramLayout = { ...narrow, id: "medium" };
const wide: DiagramLayout = { ...narrow, id: "wide" };

/** Scroll sequence, phones and tablets: compact mono labels with enlarged hit targets. */
const strip: DiagramLayout = {
  ...narrow,
  id: "strip",
  unit: 44,
  stroke: 5,
  labelSize: { layer: 22, language: 18 },
  radius: { layer: 0.42, language: 0.25, terminal: 0.36 },
  monoLabels: true,
  hitSize: 1.4,
};

/** Scroll sequence, desktop: fills the left column cleanly at high legibility (~12.5-17px rendered). */
const stage: DiagramLayout = {
  ...narrow,
  id: "stage",
  unit: 52,
  stroke: 6,
  labelSize: { layer: 23, language: 17 },
  radius: { layer: 0.42, language: 0.25, terminal: 0.36 },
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
