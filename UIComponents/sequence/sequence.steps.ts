import type { Project, Tag, WorkExperience } from "@/features";
import { projectNodeId, roleNodeId } from "../console/console.types";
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

export type SequenceStepKind = "layer" | "role" | "project" | "terminal";

export interface SequenceStep {
  /** Anchor id of the step's article (`paso-<slug>`), also the no-JS jump target. */
  anchor: string;
  /** Console node shown at this step: a stack layer, `role:<id>`, `project:<id>` or `terminal`. */
  nodeId: string;
  kind: SequenceStepKind;
  /** Short name for the step indicator (layer label, company or project title). */
  label: string;
  /** Diagram nodes lit at full color. */
  lit: DiagramNodeId[];
  /** Connectors carrying current. */
  energized: DiagramEdgeId[];
}

/** Stack layers in the order the current visits them. */
const LAYER_ORDER = ["mobile", "api", "data", "erp"] as const satisfies DiagramNodeId[];

/** Language sub-nodes light with their parent layer. */
const SUB_NODES: Partial<Record<DiagramNodeId, DiagramNodeId[]>> = {
  mobile: ["kotlin"],
  api: ["go", "python"],
};

/** The main current, source to terminal. */
const MAIN_PATH: DiagramEdgeId[] = ["mobile-api", "api-data", "data-erp", "erp-terminal"];

/**
 * Explicit tag -> layer mapping for roles and projects (keys are lowercase).
 * Only tags that unambiguously belong to one layer are listed; anything else
 * (frontend frameworks, TypeScript, Docker, ...) lights nothing rather than
 * being guessed into a claim.
 */
const TAG_LAYERS: Record<string, DiagramNodeId[]> = {
  ios: ["mobile"],
  swift: ["mobile"],
  android: ["mobile"],
  flutter: ["mobile"],
  dart: ["mobile"],
  "react native": ["mobile"],
  kotlin: ["mobile", "kotlin"],
  aws: ["api"],
  nestjs: ["api"],
  "node.js": ["api"],
  express: ["api"],
  "rest api": ["api"],
  go: ["api", "go"],
  golang: ["api", "go"],
  python: ["api", "python"],
  sql: ["data"],
  postgresql: ["data"],
  mysql: ["data"],
  typeorm: ["data"],
  prisma: ["data"],
  sap: ["erp"],
  "sap integration": ["erp"],
  softland: ["erp"],
};

const nodeOrder = (id: DiagramNodeId) => diagramNodes.findIndex((node) => node.id === id);

/** Diagram nodes a role or project touched, from its tags; unmapped tags are ignored. */
export const layersForTags = (tags: Tag[]): DiagramNodeId[] => {
  const lit = new Set<DiagramNodeId>();
  for (const tag of tags) {
    for (const id of TAG_LAYERS[tag.name.trim().toLowerCase()] ?? []) lit.add(id);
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
}

/**
 * Steps in order: the stack layers (mobile, api, data, erp), then one step
 * per role and per project, then the terminal where the circuit closes.
 */
export const buildSequenceSteps = ({ workExperience, projects, nodeLabels }: SequenceSourceData): SequenceStep[] => {
  const layers = LAYER_ORDER.map((id, index): SequenceStep => {
    const subs = SUB_NODES[id] ?? [];
    return {
      anchor: toAnchor(id),
      nodeId: id,
      kind: "layer",
      label: nodeLabels[id],
      lit: [id, ...subs],
      // The current has travelled the main path up to this layer and feeds its languages.
      energized: [
        ...MAIN_PATH.slice(0, index),
        ...diagramEdges.filter((edge) => edge.from === id && subs.includes(edge.to)).map((edge) => edge.id),
      ],
    };
  });

  const roles = workExperience.map((work): SequenceStep => {
    const lit = layersForTags(work.tags);
    const nodeId = roleNodeId(work.id);
    return { anchor: toAnchor(nodeId), nodeId, kind: "role", label: work.company, lit, energized: edgesWithin(lit) };
  });

  const records = projects.map((project): SequenceStep => {
    const lit = layersForTags(project.tags);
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

  return [...layers, ...roles, ...records, terminal];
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

/** Labels of the lit stack layers, for the stage readout. */
export const litLayerLabels = (step: SequenceStep, nodeLabels: DiagramStrings["nodes"]): string[] =>
  step.lit
    .filter((id) => diagramNodes.find((node) => node.id === id)?.kind === "layer")
    .map((id) => nodeLabels[id]);
