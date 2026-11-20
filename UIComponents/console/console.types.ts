/**
 * View model of the retro console. Plain serializable data, so a server
 * component can build it and hand it to the client console unchanged.
 */

/** Width / height of the CRT screen, shared by the 3D glass and the CSS fallback. */
export const CONSOLE_SCREEN_ASPECT = 5 / 4;

/** Tabs of the terminal, in display order. */
export type ConsoleTabId = "perfil" | "stack" | "log" | "proyectos" | "contacto";

export interface ConsoleLink {
  label: string;
  href: string;
  /** Secondary readout next to the label, e.g. a handle. */
  detail?: string;
  /** Opens in a new tab. */
  external?: boolean;
}

/** One record on the screen: a profile, a role, a project or a stack node. */
export interface ConsoleEntry {
  id: string;
  title: string;
  /** Short readouts under the title (period, serial code, reference). */
  meta?: string[];
  /** Paragraphs of running copy. */
  body?: string[];
  tags?: string[];
  links?: ConsoleLink[];
}

/** Entries of every tab except STACK, which reads from the node map. */
export type ConsoleTabEntries = Record<Exclude<ConsoleTabId, "stack">, ConsoleEntry[]>;

/** Node id prefixes of the records that the scroll sequence shows one by one. */
export const ROLE_NODE_PREFIX = "role:";
export const PROJECT_NODE_PREFIX = "project:";

/** Node id of a work-experience role, e.g. `role:work-1`. */
export const roleNodeId = (roleId: string) => `${ROLE_NODE_PREFIX}${roleId}`;
/** Node id of a project, e.g. `project:proj-1`. */
export const projectNodeId = (projectId: string) => `${PROJECT_NODE_PREFIX}${projectId}`;

/**
 * Tab that shows a node: the terminal opens CONTACTO, a role (`role:<id>`)
 * opens LOG, a project (`project:<id>`) opens PROYECTOS, and every stack
 * node is shown on STACK.
 */
export const tabForNode = (nodeId: string): ConsoleTabId => {
  if (nodeId === "terminal") return "contacto";
  if (nodeId.startsWith(ROLE_NODE_PREFIX)) return "log";
  if (nodeId.startsWith(PROJECT_NODE_PREFIX)) return "proyectos";
  return "stack";
};

/**
 * Console content keyed by node id: diagram nodes (`mobile`, `api`, ...
 * `terminal`), roles (`role:<id>`) and projects (`project:<id>`).
 */
export type ConsoleNodeMap = Record<string, ConsoleEntry>;

export interface ConsoleContent {
  tabs: ConsoleTabEntries;
  nodes: ConsoleNodeMap;
  /** Node ids listed, in order, on the STACK tab when no node is active. */
  stackIndex: string[];
}
