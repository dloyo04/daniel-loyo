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

/** Console content keyed by diagram node id (`mobile`, `api`, ... `terminal`). */
export type ConsoleNodeMap = Record<string, ConsoleEntry>;

export interface ConsoleContent {
  tabs: ConsoleTabEntries;
  nodes: ConsoleNodeMap;
  /** Node ids listed, in order, on the STACK tab when no node is active. */
  stackIndex: string[];
}
