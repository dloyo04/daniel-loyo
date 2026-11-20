/**
 * Static model of the hero wiring diagram: the full stack drawn as one
 * schematic. Nodes and edges are layout independent (ids, labels, signal
 * colors); each responsive layout places them on its own grid in cell units,
 * so 1 grid unit always equals one cell of the page's visible grid.
 *
 * Ids are stable on purpose: later tasks attach per-node content and drive
 * the scroll-linked current (node activation, stroke-dashoffset) by id.
 */

export type DiagramNodeId =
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

/** Where a node's label sits: above-right, right, centered below, or centered above. */
export type LabelPlacement = "ne" | "e" | "s" | "n";

export interface DiagramNode {
  id: DiagramNodeId;
  label: string;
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
  /** Sets every label in the mono face (compact layouts where the wide display face does not fit). */
  monoLabels?: boolean;
  nodes: Record<DiagramNodeId, NodePlacement>;
  /** Bend points between `from` and `to`; every segment must be horizontal or vertical. */
  routes: Record<DiagramEdgeId, GridPoint[]>;
  /** The terminal's action group: grows to the right of the terminal node (hero layouts only). */
  actions?: { direction: "row" | "column" };
}

export const diagramNodes: DiagramNode[] = [
  { id: "mobile", label: "MÓVIL", kind: "layer" },
  { id: "api", label: "API · AWS", kind: "layer" },
  { id: "data", label: "DATOS", kind: "layer" },
  { id: "erp", label: "ERP · SAP", kind: "layer" },
  { id: "kotlin", label: "KOTLIN", kind: "language" },
  { id: "go", label: "GO", kind: "language" },
  { id: "python", label: "PYTHON", kind: "language" },
  { id: "terminal", label: "CONTACTO", kind: "terminal" },
];

/** Main current in hazard red; mobile branch in amber; backend languages in cobalt. */
export const diagramEdges: DiagramEdge[] = [
  { id: "mobile-api", from: "mobile", to: "api", signal: "hazard" },
  { id: "api-data", from: "api", to: "data", signal: "hazard" },
  { id: "data-erp", from: "data", to: "erp", signal: "hazard" },
  { id: "erp-terminal", from: "erp", to: "terminal", signal: "hazard" },
  { id: "mobile-kotlin", from: "mobile", to: "kotlin", signal: "amber" },
  { id: "api-go", from: "api", to: "go", signal: "cobalt" },
  { id: "api-python", from: "api", to: "python", signal: "cobalt" },
];

/** Accessible description of the whole diagram (the visible labels stay real text). */
export const diagramDescription =
  "Esquema del stack completo: Móvil, con Kotlin, conecta con API · AWS, con Go y Python; la API conecta con Datos, Datos con ERP · SAP, y el circuito termina en contacto.";

/** Phones: a vertical re-lay of the circuit, 10 cells wide. */
const narrow: DiagramLayout = {
  id: "narrow",
  cols: 10,
  rows: 17,
  unit: 32,
  stroke: 4,
  labelSize: { layer: 14, language: 13 },
  nodes: {
    mobile: { at: { col: 1, row: 1 }, label: "ne" },
    kotlin: { at: { col: 5, row: 3 }, label: "e" },
    api: { at: { col: 1, row: 5 }, label: "ne" },
    go: { at: { col: 4, row: 7 }, label: "e" },
    python: { at: { col: 7, row: 7 }, label: "e" },
    data: { at: { col: 1, row: 9 }, label: "ne" },
    erp: { at: { col: 4, row: 12 }, label: "e" },
    terminal: { at: { col: 4, row: 15 } },
  },
  routes: {
    "mobile-api": [],
    "api-data": [],
    "data-erp": [{ col: 4, row: 9 }],
    "erp-terminal": [],
    "mobile-kotlin": [{ col: 5, row: 1 }],
    "api-go": [{ col: 4, row: 5 }],
    "api-python": [{ col: 7, row: 5 }],
  },
  actions: { direction: "column" },
};

/** Tablets and small laptops: the desktop staircase compressed to 16 cells. */
const medium: DiagramLayout = {
  id: "medium",
  cols: 16,
  rows: 8,
  unit: 60,
  stroke: 5,
  labelSize: { layer: 22, language: 20 },
  nodes: {
    mobile: { at: { col: 1, row: 1 }, label: "ne" },
    api: { at: { col: 4, row: 4 }, label: "ne" },
    data: { at: { col: 8, row: 4 }, label: "e" },
    erp: { at: { col: 11, row: 1 }, label: "ne" },
    terminal: { at: { col: 11, row: 6 } },
    kotlin: { at: { col: 2, row: 6 }, label: "s" },
    go: { at: { col: 6, row: 5 }, label: "e" },
    python: { at: { col: 6, row: 7 }, label: "e" },
  },
  routes: {
    "mobile-api": [{ col: 4, row: 1 }],
    "api-data": [],
    "data-erp": [{ col: 8, row: 1 }],
    "erp-terminal": [],
    "mobile-kotlin": [{ col: 1, row: 6 }],
    "api-go": [{ col: 4, row: 5 }],
    "api-python": [{ col: 4, row: 7 }],
  },
  actions: { direction: "column" },
};

/** Desktop (>= 1280px): the full staircase across 20 cells. */
const wide: DiagramLayout = {
  id: "wide",
  cols: 20,
  rows: 8,
  unit: 60,
  stroke: 5,
  labelSize: { layer: 20, language: 16 },
  nodes: {
    mobile: { at: { col: 1, row: 1 }, label: "ne" },
    api: { at: { col: 5, row: 4 }, label: "ne" },
    data: { at: { col: 10, row: 4 }, label: "e" },
    erp: { at: { col: 14, row: 1 }, label: "ne" },
    terminal: { at: { col: 14, row: 6 } },
    kotlin: { at: { col: 3, row: 6 }, label: "s" },
    go: { at: { col: 7, row: 5 }, label: "e" },
    python: { at: { col: 7, row: 7 }, label: "e" },
  },
  routes: {
    "mobile-api": [{ col: 5, row: 1 }],
    "api-data": [],
    "data-erp": [{ col: 10, row: 1 }],
    "erp-terminal": [],
    "mobile-kotlin": [{ col: 1, row: 6 }],
    "api-go": [{ col: 5, row: 5 }],
    "api-python": [{ col: 5, row: 7 }],
  },
  actions: { direction: "row" },
};

/**
 * Scroll sequence, phones and tablets: the circuit as a compact horizontal
 * strip under the console, 10 cells wide. Labels sit above the main current
 * (the terminal's below, clear of its neighbour) and below the language
 * sub-nodes, set in the mono face so they fit.
 */
const strip: DiagramLayout = {
  id: "strip",
  cols: 10,
  rows: 5,
  unit: 32,
  stroke: 3,
  labelSize: { layer: 12, language: 12 },
  monoLabels: true,
  nodes: {
    mobile: { at: { col: 1, row: 2 }, label: "n" },
    api: { at: { col: 3, row: 2 }, label: "n" },
    data: { at: { col: 5, row: 2 }, label: "n" },
    erp: { at: { col: 7, row: 2 }, label: "n" },
    terminal: { at: { col: 9, row: 2 }, label: "s" },
    kotlin: { at: { col: 0, row: 4 }, label: "s" },
    go: { at: { col: 2, row: 4 }, label: "s" },
    python: { at: { col: 4, row: 4 }, label: "s" },
  },
  routes: {
    "mobile-api": [],
    "api-data": [],
    "data-erp": [],
    "erp-terminal": [],
    // Sub-nodes fork out under their layer (Kotlin left of Mobile, Go and
    // Python either side of the API), so their labels never touch.
    "mobile-kotlin": [{ col: 1, row: 3 }, { col: 0, row: 3 }],
    "api-go": [{ col: 3, row: 3 }, { col: 2, row: 3 }],
    "api-python": [{ col: 3, row: 3 }, { col: 4, row: 3 }],
  },
};

/**
 * Scroll sequence, desktop: the circuit re-laid as a 10 x 11 cell column
 * beside the console, the main current running down the left edge.
 */
const stage: DiagramLayout = {
  id: "stage",
  cols: 10,
  rows: 11,
  unit: 60,
  stroke: 5,
  labelSize: { layer: 20, language: 16 },
  nodes: {
    mobile: { at: { col: 1, row: 1 }, label: "ne" },
    kotlin: { at: { col: 5, row: 2 }, label: "e" },
    api: { at: { col: 1, row: 4 }, label: "ne" },
    go: { at: { col: 5, row: 6 }, label: "e" },
    python: { at: { col: 8, row: 6 }, label: "e" },
    data: { at: { col: 1, row: 8 }, label: "ne" },
    erp: { at: { col: 6, row: 8 }, label: "ne" },
    terminal: { at: { col: 6, row: 10 }, label: "e" },
  },
  routes: {
    "mobile-api": [],
    "api-data": [],
    "data-erp": [],
    "erp-terminal": [],
    "mobile-kotlin": [{ col: 5, row: 1 }],
    "api-go": [{ col: 5, row: 4 }],
    "api-python": [{ col: 8, row: 4 }],
  },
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

/** Hops from the source node (`mobile`) along the current; times the current's travel. */
export const nodeDepth: Record<DiagramNodeId, number> = (() => {
  const depth = { mobile: 0 } as Record<DiagramNodeId, number>;
  const queue: DiagramNodeId[] = ["mobile"];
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
