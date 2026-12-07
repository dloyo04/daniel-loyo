"use client";

/*
 * Amber CRT terminal. Its CRT techniques (screen glass, scanlines, power-on
 * scale, tab bar joined by rules) are adapted from the free Framer Community
 * "PipBoy" component (Framer Community Terms 7.3.1), rewritten for React
 * without the `framer` runtime and restyled to the site's amber phosphor.
 *
 * It is styled with a CSS module on the theme's CSS variables: it needs
 * container-query units, keyframes and pseudo-elements, and in the WebGL scene
 * its element is re-transformed every frame, so static class names keep it
 * cheap and identical in the scene, the CSS fallback and the server render.
 */

import {
  Fragment,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { formatMessage, type CommonStrings, type ConsoleStrings } from "../i18n";
import { useBootSequence, useTypewriter, type BootPhase } from "./console.hooks";
import {
  CONSOLE_TURN_MS,
  tabForNode,
  type ConsoleContent,
  type ConsoleEntry,
  type ConsoleTabId,
} from "./console.types";
import styles from "./RetroConsole.module.css";

/** Tabs of the terminal, in display order; their labels come from `ConsoleScreenStrings.tabs`. */
export const CONSOLE_TAB_IDS: ConsoleTabId[] = ["perfil", "stack", "log", "proyectos", "contacto"];

/** UI strings of the terminal in the page language (the records themselves are in `content`). */
export type ConsoleScreenStrings = Pick<
  ConsoleStrings,
  "tabs" | "tablistLabel" | "boot" | "skipBoot" | "empty" | "more" | "restart" | "pageLabel"
> &
  Pick<CommonStrings, "technologies" | "newTab">;

/**
 * CRT power-on: the picture opens from a scan line, dips once, then settles.
 * Only scale and opacity move: a brightness filter would clip the amber
 * phosphor towards yellow.
 */
const POWER_ON: Keyframe[] = [
  { transform: "scaleY(0.012)", opacity: 0.55 },
  { transform: "scaleY(1)", opacity: 1, offset: 0.4 },
  { opacity: 0.45, offset: 0.55 },
  { opacity: 1, offset: 0.7 },
  { transform: "scaleY(1)", opacity: 1 },
];
const POWER_ON_MS = 420;

/**
 * The console's one rehearsed reveal (its first record, right after the boot)
 * waits for the turn and the full power-on before the whole page types.
 */
const NODE_TYPE_DELAY_MS = CONSOLE_TURN_MS + POWER_ON_MS;

/**
 * Every later record powers on together with the turn and starts typing its
 * heading once the picture has opened (the first 40% of the power-on), so it
 * reads within about a second of the current's arrival.
 */
const QUICK_TYPE_DELAY_MS = Math.round(POWER_ON_MS * 0.4);

export interface ConsoleScreenProps {
  /** Unique per mounted screen; prefixes the tab and panel ids. */
  idPrefix: string;
  content: ConsoleContent;
  activeTab: ConsoleTabId;
  activeNodeId: string | null;
  onTabChange: (tab: ConsoleTabId) => void;
  /** Starts the boot sequence and typing; before that the text is shown at once. */
  play: boolean;
  reducedMotion: boolean;
  /** The visitor pointed at or focused the screen. */
  onEngage?: () => void;
  strings: ConsoleScreenStrings;
}

interface PanelSelection {
  entries: ConsoleEntry[];
  /** STACK index without an active node: one summary line per layer. */
  summary: boolean;
}

const selectEntries = (
  content: ConsoleContent,
  tab: ConsoleTabId,
  activeNodeId: string | null,
): PanelSelection => {
  // The active node narrows its own tab to that one record (the profile, a
  // stack layer, a role or a project); any other tab lists all its records.
  const node = activeNodeId && tabForNode(activeNodeId) === tab ? content.nodes[activeNodeId] : undefined;
  if (tab !== "stack") return { entries: node && tab !== "contacto" ? [node] : content.tabs[tab], summary: false };
  if (node) return { entries: [node], summary: false };
  return {
    entries: content.stackIndex.map((id) => content.nodes[id]).filter(Boolean),
    summary: true,
  };
};

/* ---------- Pages: records cut between whole sentences, never clipped ---------- */

/**
 * Where a run of copy may break: before a sentence (0), a clause (1) or any
 * word (2). Pages prefer the lowest rank that still leaves body text on them.
 */
type BreakRank = 0 | 1 | 2;

/** The smallest unit a page may start or end on: running copy is cut into words. */
type Block =
  | { kind: "head"; entry: number }
  | { kind: "sentence"; entry: number; paragraph: number; text: string; rank: BreakRank }
  | { kind: "tags"; entry: number }
  | { kind: "links"; entry: number };

/** Splits running copy after sentence punctuation followed by a space ("Vue.js" stays whole). */
const splitSentences = (text: string) => text.split(/(?<=[.!?…])\s+/).filter(Boolean);

/** Splits a sentence after clause punctuation; the pieces rejoin with one space. */
const splitClauses = (sentence: string) => sentence.split(/(?<=[,;:])\s+/).filter(Boolean);

/** Copy the screen shows: the record's screen-length version when it has one. */
const screenCopy = (entry: ConsoleEntry) => entry.screen ?? entry.body ?? [];

const toBlocks = (entries: ConsoleEntry[], summary: boolean): Block[] =>
  entries.flatMap((entry, index): Block[] => {
    const paragraphs = summary ? screenCopy(entry).slice(0, 1) : screenCopy(entry);
    const blocks: Block[] = [{ kind: "head", entry: index }];
    paragraphs.forEach((paragraph, p) =>
      splitSentences(paragraph).forEach((sentence) =>
        splitClauses(sentence).forEach((clause, clauseIndex) =>
          clause
            .split(/\s+/)
            .filter(Boolean)
            .forEach((text, word) => {
              const rank: BreakRank = word > 0 ? 2 : clauseIndex > 0 ? 1 : 0;
              blocks.push({ kind: "sentence", entry: index, paragraph: p, text, rank });
            }),
        ),
      ),
    );
    if (!summary && entry.tags?.length) blocks.push({ kind: "tags", entry: index });
    if (!summary && entry.links?.length) blocks.push({ kind: "links", entry: index });
    return blocks;
  });

/** Text of one block in render order, so the typewriter can count it. */
const blockTexts = (block: Block, entry: ConsoleEntry, summary: boolean): string[] => {
  switch (block.kind) {
    case "head":
      return summary ? [entry.title] : [entry.title, ...(entry.meta ?? [])];
    case "sentence":
      return [block.text];
    case "tags":
      return entry.tags ?? [];
    case "links":
      return (entry.links ?? []).flatMap((link) => [link.label, link.detail ?? ""]);
  }
};

type PageRange = [start: number, end: number];

const rankOf = (block: Block): BreakRank => (block.kind === "sentence" ? block.rank : 0);

/** Top gap of running copy (`.body` margin), which a page opening mid-paragraph also gets. */
const BODY_GAP_EM = 0.6;

/**
 * Greedy page breaks from the measured blocks. The measure lays the copy out
 * as it reads (words inline, one paragraph per paragraph), so a page that
 * opens mid-paragraph only reflows into the same or fewer lines. Pages break
 * before a whole sentence, else before a clause, else between words: the
 * finer break is taken only when the coarser one would leave the page with
 * nothing under its heading, so body text always starts right under the
 * header. A heading never ends a page.
 */
const paginate = (blocks: Block[], elements: HTMLElement[], limit: number): PageRange[] => {
  if (blocks.length === 0 || elements.length !== blocks.length || limit <= 0) return [[0, blocks.length]];
  const marginTop = (element: HTMLElement, block: Block) => {
    const style = getComputedStyle(element);
    return block.kind === "sentence" ? parseFloat(style.fontSize) * BODY_GAP_EM : parseFloat(style.marginTop) || 0;
  };
  const hasBody = (start: number, end: number) => blocks.slice(start, end).some((block) => block.kind !== "head");
  const pages: PageRange[] = [];
  let start = 0;
  for (let index = 0; index < blocks.length; index++) {
    const first = elements[start];
    const last = elements[index];
    const height = marginTop(first, blocks[start]) + last.offsetTop + last.offsetHeight - first.offsetTop;
    if (height > limit && index > start) {
      let end = index;
      for (const rank of [0, 1] as const) {
        let candidate = index;
        while (candidate > start + 1 && rankOf(blocks[candidate]) > rank) candidate -= 1;
        if (rankOf(blocks[candidate]) <= rank && hasBody(start, candidate)) {
          end = candidate;
          break;
        }
      }
      if (blocks[end - 1].kind === "head" && end - 1 > start) end -= 1;
      pages.push([start, end]);
      start = end;
      index = end - 1;
    }
  }
  pages.push([start, blocks.length]);
  return pages;
};

const samePages = (a: PageRange[], b: PageRange[]) =>
  a.length === b.length && a.every(([start, end], index) => start === b[index][0] && end === b[index][1]);

/** Measures the panel and returns the page ranges of `blocks`, re-measured on resize and font loads. */
const usePages = (
  blocks: Block[],
  blocksKey: string,
  panelRef: RefObject<HTMLElement | null>,
  measureRef: RefObject<HTMLElement | null>,
) => {
  const [measured, setMeasured] = useState<{ key: string; pages: PageRange[] }>({ key: "", pages: [] });

  const measure = useCallback(() => {
    const panel = panelRef.current;
    const layer = measureRef.current;
    if (!panel || !layer) return;
    const elements = Array.from(layer.querySelectorAll<HTMLElement>("[data-block]"));
    // A couple of pixels of slack keeps sub-pixel rounding from clipping a last line.
    const pages = paginate(blocks, elements, panel.clientHeight - 2);
    setMeasured((current) =>
      current.key === blocksKey && samePages(current.pages, pages) ? current : { key: blocksKey, pages },
    );
  }, [blocks, blocksKey, panelRef, measureRef]);

  useLayoutEffect(() => {
    measure();
    const panel = panelRef.current;
    const layer = measureRef.current;
    if (!panel || !layer || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(panel);
    observer.observe(layer);
    return () => observer.disconnect();
  }, [measure, panelRef, measureRef]);

  return measured.key === blocksKey && measured.pages.length > 0 ? measured.pages : [[0, blocks.length] as PageRange];
};

/* ---------- Typing ---------- */

interface Typer {
  /** Text typed up to the revealed count; untyped text stays in place, transparent. */
  type: (text: string) => ReactNode;
  /** Whether the next `type` call has started (or finished) typing. */
  started: (text: string) => boolean;
}

/**
 * Renders each successive text block typed up to `revealed` characters.
 * Untyped text stays in the DOM (transparent) so the layout never jumps and
 * the copy stays selectable and readable by assistive technology.
 */
const createTyper = (revealed: number): Typer => {
  let offset = 0;
  return {
    started: (text) => text.length > 0 && revealed > offset,
    type: (text) => {
      const start = offset;
      offset += text.length;
      if (revealed >= offset) return text;
      if (revealed <= start) return <span className={styles.untyped}>{text}</span>;
      const cut = revealed - start;
      return (
        <>
          {text.slice(0, cut)}
          <span className={styles.cursor} aria-hidden="true" />
          <span className={styles.untyped}>{text.slice(cut)}</span>
        </>
      );
    },
  };
};

/* ---------- Rendering ---------- */

/*
 * The block renderers are plain functions, called in document order while a
 * page renders: the typer's running offset depends on that order, which
 * child components (rendered after their parent) would not keep.
 */

type BlockStrings = Pick<ConsoleScreenStrings, "technologies" | "newTab">;

const renderHead = (key: string, entry: ConsoleEntry, summary: boolean, typer: Typer) => (
  <Fragment key={key}>
    <h3 className={styles.title}>{typer.type(entry.title)}</h3>
    {!summary && entry.meta && entry.meta.length > 0 && (
      <p className={styles.meta}>
        {entry.meta.map((item) => (
          <span key={item} className={styles.metaItem}>
            {typer.type(item)}
          </span>
        ))}
      </p>
    )}
  </Fragment>
);

/** Marks a measured element as one block of the page model. */
type MeasureMark = { "data-block"?: "" };

const renderTags = (key: string, entry: ConsoleEntry, typer: Typer, strings: BlockStrings, mark: MeasureMark = {}) => (
  <ul key={key} className={styles.tags} aria-label={strings.technologies} {...mark}>
    {(entry.tags ?? []).map((tag) => {
      // The chip's outline is drawn together with its label, never ahead of it.
      const started = typer.started(tag);
      return (
        <li key={tag} className={styles.tag} data-typed={started}>
          {typer.type(tag)}
        </li>
      );
    })}
  </ul>
);

const renderLinks = (key: string, entry: ConsoleEntry, typer: Typer, strings: BlockStrings, mark: MeasureMark = {}) => (
  <ul key={key} className={styles.links} {...mark}>
    {(entry.links ?? []).map((link) => (
      <li key={link.href}>
        <a
          className={styles.link}
          href={link.href}
          {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {typer.type(link.label)}
          {link.external && <span className={styles.visuallyHidden}>{strings.newTab}</span>}
        </a>
        {link.detail && <span className={styles.linkDetail}>{typer.type(link.detail)}</span>}
      </li>
    ))}
  </ul>
);

/**
 * One page of the panel: its blocks grouped back into one article per record
 * and one paragraph per run of sentences, so copy reads as written.
 */
const PageView = ({
  blocks,
  entries,
  summary,
  typer,
  strings,
}: {
  blocks: Block[];
  entries: ConsoleEntry[];
  summary: boolean;
  typer: Typer;
  strings: BlockStrings;
}) => {
  const groups: Block[][] = [];
  for (const block of blocks) {
    const group = groups[groups.length - 1];
    if (group && group[0].entry === block.entry) group.push(block);
    else groups.push([block]);
  }

  return groups.map((group) => {
    const entry = entries[group[0].entry];
    const parts: ReactNode[] = [];
    for (let index = 0; index < group.length; index++) {
      const block = group[index];
      if (block.kind === "head") parts.push(renderHead("head", entry, summary, typer));
      if (block.kind === "tags") parts.push(renderTags("tags", entry, typer, strings));
      if (block.kind === "links") parts.push(renderLinks("links", entry, typer, strings));
      if (block.kind === "sentence") {
        const run: string[] = [block.text];
        while (group[index + 1]?.kind === "sentence") {
          const next = group[index + 1] as Extract<Block, { kind: "sentence" }>;
          if (next.paragraph !== block.paragraph) break;
          run.push(next.text);
          index++;
        }
        parts.push(
          <p key={`p-${block.paragraph}-${index}`} className={styles.body}>
            {run.map((text, position) => (
              <Fragment key={position}>
                {position > 0 && " "}
                {typer.type(text)}
              </Fragment>
            ))}
          </p>,
        );
      }
    }
    return (
      <article key={`${entry.id}-${group[0].kind}`} className={styles.entry}>
        {parts}
      </article>
    );
  });
};

/**
 * Invisible copy of the whole record, laid out as it reads, with every block
 * marked (`data-block`) so page breaks can be measured: words are inline spans
 * inside their paragraph, so a page never carries a gap the screen would not.
 */
const MeasureView = ({
  blocks,
  entries,
  summary,
  strings,
}: {
  blocks: Block[];
  entries: ConsoleEntry[];
  summary: boolean;
  strings: BlockStrings;
}) => {
  const full = createTyper(Number.POSITIVE_INFINITY);
  const mark: MeasureMark = { "data-block": "" };
  const nodes: ReactNode[] = [];
  for (let index = 0; index < blocks.length; index++) {
    const block = blocks[index];
    const entry = entries[block.entry];
    const key = `${block.kind}-${index}`;
    if (block.kind === "head") {
      nodes.push(
        <div key={key} className={block.entry > 0 ? styles.measureSeparated : undefined} {...mark}>
          {renderHead("head", entry, summary, full)}
        </div>,
      );
    } else if (block.kind === "tags") {
      nodes.push(renderTags(key, entry, full, strings, mark));
    } else if (block.kind === "links") {
      nodes.push(renderLinks(key, entry, full, strings, mark));
    } else {
      const words = [block.text];
      while (true) {
        const next = blocks[index + 1];
        if (next?.kind !== "sentence" || next.entry !== block.entry || next.paragraph !== block.paragraph) break;
        words.push(next.text);
        index++;
      }
      nodes.push(
        <p key={key} className={styles.body}>
          {words.map((text, position) => (
            <Fragment key={position}>
              {position > 0 && " "}
              <span className={styles.measureWord} {...mark}>
                {text}
              </span>
            </Fragment>
          ))}
        </p>,
      );
    }
  }
  return nodes;
};

/**
 * Runs the power-on flicker when the boot finishes and on each node change,
 * together with the console's turn. A new run cancels the one in flight, so
 * records skipped by a fast scroll never flicker late.
 */
const usePowerOn = (
  target: RefObject<HTMLElement | null>,
  phase: BootPhase,
  activeNodeId: string | null,
  enabled: boolean,
) => {
  const running = useRef<Animation | null>(null);
  const powerOn = useCallback(() => {
    const element = target.current;
    running.current?.cancel();
    running.current = null;
    if (!enabled || !element || typeof element.animate !== "function") return;
    running.current = element.animate(POWER_ON, { duration: POWER_ON_MS, easing: "steps(12, end)" });
  }, [target, enabled]);

  useEffect(() => () => running.current?.cancel(), []);

  const previousPhase = useRef(phase);
  useEffect(() => {
    if (previousPhase.current !== "done" && phase === "done") powerOn();
    previousPhase.current = phase;
  }, [phase, powerOn]);

  const previousNode = useRef(activeNodeId);
  useEffect(() => {
    if (previousNode.current !== activeNodeId && activeNodeId) powerOn();
    previousNode.current = activeNodeId;
  }, [activeNodeId, powerOn]);
};

const pad = (value: number) => String(value).padStart(2, "0");

export const ConsoleScreen = ({
  idPrefix,
  content,
  activeTab,
  activeNodeId,
  onTabChange,
  play,
  reducedMotion,
  onEngage,
  strings,
}: ConsoleScreenProps) => {
  const innerRef = useRef<HTMLDivElement>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const measureRef = useRef<HTMLDivElement>(null);
  const boot = useBootSequence(strings.boot.length, play, reducedMotion);
  const animate = play && !reducedMotion;

  const { entries, summary } = useMemo(
    () => selectEntries(content, activeTab, activeNodeId),
    [content, activeTab, activeNodeId],
  );
  const blocks = useMemo(() => toBlocks(entries, summary), [entries, summary]);
  const blocksKey = `${activeTab}|${activeNodeId ?? ""}|${blocks.length}`;
  const pages = usePages(blocks, blocksKey, panelRef, measureRef);

  // The page resets to the first whenever the record changes.
  const [paging, setPaging] = useState({ key: blocksKey, page: 0 });
  const page = paging.key === blocksKey ? Math.min(paging.page, pages.length - 1) : 0;
  const [pageStart, pageEnd] = pages[page] ?? [0, blocks.length];
  const pageBlocks = blocks.slice(pageStart, pageEnd);
  const lastPage = page === pages.length - 1;
  const turnPage = () => setPaging({ key: blocksKey, page: lastPage ? 0 : page + 1 });

  const total = useMemo(
    () =>
      pageBlocks.reduce(
        (sum, block) => sum + blockTexts(block, entries[block.entry], summary).join("").length,
        0,
      ),
    [pageBlocks, entries, summary],
  );
  // After the first reveal only the page's leading heading types; the rest shows at once.
  const headTotal = useMemo(() => {
    const first = pageBlocks[0];
    return first?.kind === "head" ? blockTexts(first, entries[first.entry], summary).join("").length : 0;
  }, [pageBlocks, entries, summary]);
  const revealed = useTypewriter(total, `${activeTab}|${page}`, activeNodeId ?? "", animate && boot.phase === "done", {
    nodeDelayMs: NODE_TYPE_DELAY_MS,
    quickTotal: headTotal,
    quickDelayMs: QUICK_TYPE_DELAY_MS,
  });
  usePowerOn(innerRef, boot.phase, activeNodeId, animate);

  const tabId = (tab: ConsoleTabId) => `${idPrefix}-tab-${tab}`;
  const panelId = `${idPrefix}-panel`;
  const activeLabel = strings.tabs[activeTab];
  const typing = Number.isFinite(revealed);
  const typer = createTyper(revealed);

  const visibleTabs = useMemo(
    () => CONSOLE_TAB_IDS.filter((tab) => tab !== "proyectos" || content.tabs.proyectos.length > 0),
    [content.tabs.proyectos.length],
  );

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = visibleTabs.indexOf(activeTab);
    const last = visibleTabs.length - 1;
    const next =
      event.key === "ArrowRight" ? (index + 1) % visibleTabs.length
      : event.key === "ArrowLeft" ? (index - 1 + visibleTabs.length) % visibleTabs.length
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : -1;
    if (next < 0) return;
    event.preventDefault();
    const nextTab = visibleTabs[next];
    onTabChange(nextTab);
    tablistRef.current?.querySelector<HTMLElement>(`[data-tab="${nextTab}"]`)?.focus();
  };

  const handleScreenKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (boot.phase === "booting" && event.key === "Escape") boot.skip();
  };

  return (
    <div
      className={styles.screen}
      data-motion={animate || undefined}
      onKeyDown={handleScreenKeyDown}
      onPointerEnter={onEngage}
      onFocus={onEngage}
    >
      <div className={styles.flicker}>
        <div ref={innerRef} className={styles.inner}>
          <div
            ref={tablistRef}
            role="tablist"
            aria-label={strings.tablistLabel}
            className={styles.tabs}
            onKeyDown={handleTabKeyDown}
          >
            {visibleTabs.map((tab, index) => {
              const selected = tab === activeTab;
              return (
                <span key={tab} className={styles.tabSlot}>
                  {index > 0 && <span className={styles.tabRule} aria-hidden="true" />}
                  <button
                    type="button"
                    role="tab"
                    id={tabId(tab)}
                    data-tab={tab}
                    aria-selected={selected}
                    aria-controls={panelId}
                    tabIndex={selected ? 0 : -1}
                    className={styles.tab}
                    onClick={() => onTabChange(tab)}
                  >
                    {strings.tabs[tab]}
                  </button>
                </span>
              );
            })}
          </div>

          <div
            ref={panelRef}
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId(activeTab)}
            tabIndex={0}
            className={styles.panel}
          >
            {entries.length === 0 ? (
              <p className={styles.body}>{strings.empty}</p>
            ) : (
              <PageView blocks={pageBlocks} entries={entries} summary={summary} typer={typer} strings={strings} />
            )}
            {!typing && animate && <span className={styles.cursorIdle} aria-hidden="true" />}
            <div ref={measureRef} className={styles.measure} aria-hidden="true">
              <MeasureView blocks={blocks} entries={entries} summary={summary} strings={strings} />
            </div>
          </div>

          <div className={styles.status}>
            <span className={styles.statusLabel} aria-hidden="true">
              SYS/{activeLabel}
            </span>
            <span className={styles.statusRule} aria-hidden="true" />
            {pages.length > 1 && (
              <>
                <span className={styles.pageReadout} aria-hidden="true">
                  {pad(page + 1)}/{pad(pages.length)}
                </span>
                <button type="button" className={styles.pageKey} aria-controls={panelId} onClick={turnPage}>
                  <span aria-hidden="true">[</span>
                  {lastPage ? (
                    <>
                      <span aria-hidden="true">◂ </span>
                      {strings.restart}
                    </>
                  ) : (
                    <>
                      {strings.more}
                      <span aria-hidden="true"> ▸</span>
                    </>
                  )}
                  <span aria-hidden="true">]</span>
                  <span className={styles.visuallyHidden}>
                    {` (${formatMessage(strings.pageLabel, { current: page + 1, total: pages.length })})`}
                  </span>
                </button>
              </>
            )}
            <span className={styles.statusSerial} aria-hidden="true">
              UNIT-02
            </span>
          </div>
        </div>
      </div>

      <div className={styles.scanlines} aria-hidden="true" />
      <div className={styles.glass} aria-hidden="true" />

      {boot.phase === "booting" && (
        <div className={styles.boot} onClick={boot.skip}>
          <ul className={styles.bootLines} aria-hidden="true">
            {strings.boot.slice(0, boot.shown).map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>
              <span className={styles.cursorIdle} />
            </li>
          </ul>
          <button type="button" className={styles.tab} onClick={boot.skip}>
            {strings.skipBoot}
          </button>
        </div>
      )}
    </div>
  );
};
