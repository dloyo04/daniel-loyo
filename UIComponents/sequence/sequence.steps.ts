import type { LayerId, Project, Tag, WorkExperience } from "@/features";
import { PROFILE_NODE_ID, projectNodeId, roleNodeId } from "../console/console.types";
import {
  diagramEdges,
  diagramNodes,
  nodeDepth,
  type DiagramEdgeId,
  type DiagramNodeId,
} from "../heroSection/wiringDiagram.data";
import type { DiagramStrings } from "../i18n";

/**
 * Step model of the pinned scroll sequence: plain serializable data, built on
 * the server and handed to the client sequence. Each step names the console
 * node it shows and the part of the circuit it lights.
 */

export type SequenceStepKind = "profile" | "layer" | "role" | "project" | "terminal";

export interface SequenceStep {
  /** Anchor id of the step's article (`paso-<slug>`), also the no-JS jump target. */
  anchor: string;
  /** Console node shown at this step: the profile, a stack layer, `role:<id>`, `project:<id>` or `terminal`. */
  nodeId: string;
  kind: SequenceStepKind;
  /** Short name for the step indicator (profile, layer label, company or project title). */
  label: string;
  /** Diagram nodes lit at full color. */
  lit: DiagramNodeId[];
  /** Connectors carrying current. */
  energized: DiagramEdgeId[];
}

/** Stack layers in the order the current visits them. */
const LAYER_ORDER = ["web", "mobile", "api", "aws", "data", "erp"] as const satisfies readonly LayerId[];

/** Sub-nodes light with their parent layer. */
const SUB_NODES: Partial<Record<DiagramNodeId, DiagramNodeId[]>> = {
  web: ["react", "nextjs"],
  mobile: ["kotlin", "ktor", "kmp", "sqldelight", "sqlite", "offline"],
  api: ["go", "python", "javascript"],
  aws: ["lambdas", "glue", "s3", "microservices"],
  erp: ["sap", "softland"],
};

/** The main current, sources to terminal. */
const MAIN_PATH: DiagramEdgeId[] = ["web-api", "mobile-api", "api-aws", "aws-data", "data-erp", "erp-terminal"];

/**
 * A role or project lights a sub-node only when its own tags name that
 * technology and its declared layers include the sub-node's parent.
 */
const LANGUAGE_TAGS: Record<string, DiagramNodeId> = {
  react: "react",
  "react.js": "react",
  "next.js": "nextjs",
  nextjs: "nextjs",
  kotlin: "kotlin",
  ktor: "ktor",
  kmp: "kmp",
  "kotlin kmp": "kmp",
  sqldelight: "sqldelight",
  sqlite: "sqlite",
  "offline-first": "offline",
  go: "go",
  golang: "go",
  python: "python",
  javascript: "javascript",
  typescript: "javascript",
  lambdas: "lambdas",
  lambda: "lambdas",
  "aws glue": "glue",
  glue: "glue",
  s3: "s3",
  microservices: "microservices",
  microservicios: "microservices",
  sap: "sap",
  "sap erp": "sap",
  softland: "softland",
  "softland erp": "softland",
};

const nodeOrder = (id: DiagramNodeId) => diagramNodes.findIndex((node) => node.id === id);

/** Diagram nodes a role or project touched: its declared layers plus the languages its tags name. */
export const recordNodes = (layers: readonly LayerId[] = [], tags: readonly Tag[] = []): DiagramNodeId[] => {
  const lit = new Set<DiagramNodeId>(layers);
  for (const tag of tags) {
    const language = LANGUAGE_TAGS[tag.name.trim().toLowerCase()];
    const parent = (Object.keys(SUB_NODES) as DiagramNodeId[]).find((id) => SUB_NODES[id]?.includes(language));
    if (language && parent && lit.has(parent)) lit.add(language);
  }
  return [...lit].sort((a, b) => nodeOrder(a) - nodeOrder(b));
};

/** Connectors whose two ends are lit: the current runs between the layers a record touched. */
const edgesWithin = (lit: DiagramNodeId[]): DiagramEdgeId[] =>
  diagramEdges.filter((edge) => lit.includes(edge.from) && lit.includes(edge.to)).map((edge) => edge.id);

const toAnchor = (nodeId: string) => `paso-${nodeId.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export interface SequenceSourceData {
  workExperience: WorkExperience[];
  projects: Project[];
  /** Diagram node labels in the page language, for the layer and terminal steps. */
  nodeLabels: DiagramStrings["nodes"];
  /** Label of the profile step in the page language. */
  profileLabel: string;
}

/**
 * Steps in order: the profile (step 00), the stack layers (web, mobile, api,
 * data, erp), one step per role and per project, then the terminal where the
 * circuit closes.
 */
export const buildSequenceSteps = ({
  workExperience,
  projects,
  nodeLabels,
  profileLabel,
}: SequenceSourceData): SequenceStep[] => {
  // The circuit is still dark: the visitor reads who Daniel is first.
  const profile: SequenceStep = {
    anchor: toAnchor(PROFILE_NODE_ID),
    nodeId: PROFILE_NODE_ID,
    kind: "profile",
    label: profileLabel,
    lit: [],
    energized: [],
  };

  const layers = LAYER_ORDER.map((id): SequenceStep => {
    const subs = SUB_NODES[id] ?? [];
    return {
      anchor: toAnchor(id),
      nodeId: id,
      kind: "layer",
      label: nodeLabels[id],
      lit: [id, ...subs],
      // The current has travelled the main path up to this layer and feeds its languages.
      energized: [
        ...MAIN_PATH.filter((edgeId) => {
          const edge = diagramEdges.find((item) => item.id === edgeId);
          return edge !== undefined && nodeDepth[edge.to] <= nodeDepth[id];
        }),
        ...diagramEdges.filter((edge) => edge.from === id && subs.includes(edge.to)).map((edge) => edge.id),
      ],
    };
  });

  const roles = workExperience.map((work): SequenceStep => {
    const lit = recordNodes(work.layers, work.tags);
    const nodeId = roleNodeId(work.id);
    return { anchor: toAnchor(nodeId), nodeId, kind: "role", label: work.company, lit, energized: edgesWithin(lit) };
  });

  const records = projects.map((project): SequenceStep => {
    const lit = recordNodes(project.layers, project.tags);
    const nodeId = projectNodeId(project.id);
    return { anchor: toAnchor(nodeId), nodeId, kind: "project", label: project.title, lit, energized: edgesWithin(lit) };
  });

  // The circuit closes: every node lit, every connector carrying current.
  const terminal: SequenceStep = {
    anchor: toAnchor("terminal"),
    nodeId: "terminal",
    kind: "terminal",
    label: nodeLabels.terminal,
    lit: diagramNodes.map((node) => node.id),
    energized: diagramEdges.map((edge) => edge.id),
  };

  return [profile, ...layers, ...roles, ...records, terminal];
};

/**
 * Step each clickable diagram node jumps to: a layer to its own step, a
 * language to its parent layer's step, the terminal to the last step.
 */
export const nodeStepIndex = (steps: SequenceStep[]): Partial<Record<DiagramNodeId, number>> => {
  const targets: Partial<Record<DiagramNodeId, number>> = {};
  steps.forEach((step, index) => {
    if (step.kind === "terminal") targets.terminal = index;
    if (step.kind !== "layer") return;
    const layer = step.nodeId as DiagramNodeId;
    targets[layer] = index;
    for (const sub of SUB_NODES[layer] ?? []) targets[sub] = index;
  });
  return targets;
};

/**
 * Switch-on delays (ms) when moving from one step to another: connectors that
 * newly carry current start in order of their distance from the source, and a
 * node they reach lights once its connector has filled. Everything that turns
 * off, or was already on, switches at once.
 */
export const switchDelays = (
  from: SequenceStep,
  to: SequenceStep,
  slotMs: number,
): Partial<Record<string, number>> => {
  const wasOn = new Set(from.energized);
  const fresh = diagramEdges.filter((edge) => to.energized.includes(edge.id) && !wasOn.has(edge.id));
  if (fresh.length === 0) return {};

  const base = Math.min(...fresh.map((edge) => nodeDepth[edge.from]));
  const delays: Partial<Record<string, number>> = {};
  for (const edge of fresh) delays[edge.id] = (nodeDepth[edge.from] - base) * slotMs;

  const wasLit = new Set(from.lit);
  for (const node of to.lit) {
    if (wasLit.has(node)) continue;
    const feed = fresh.find((edge) => edge.to === node);
    if (feed) delays[node] = (nodeDepth[feed.from] - base + 1) * slotMs;
  }
  return delays;
};

/**
 * Time (ms) until the current of a step change has arrived: the last fresh
 * connector has filled and the last node it feeds has lit. The console waits
 * this long before it turns, powers on and types.
 */
export const arrivalTime = (delays: Partial<Record<string, number>>, slotMs: number): number => {
  const edgeIds = new Set<string>(diagramEdges.map((edge) => edge.id));
  let arrival = 0;
  for (const [id, delay = 0] of Object.entries(delays)) {
    arrival = Math.max(arrival, edgeIds.has(id) ? delay + slotMs : delay);
  }
  return arrival;
};

/** Labels of the lit stack layers, for the stage readout. */
export const litLayerLabels = (step: SequenceStep, nodeLabels: DiagramStrings["nodes"]): string[] =>
  step.lit
    .filter((id) => diagramNodes.find((node) => node.id === id)?.kind === "layer")
    .map((id) => nodeLabels[id]);
