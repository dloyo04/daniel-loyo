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
  useCallback,
  useEffect,
  useMemo,
  useRef,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
} from "react";
import type { CommonStrings, ConsoleStrings } from "../i18n";
import { useBootSequence, useTypewriter, type BootPhase } from "./console.hooks";
import { tabForNode, type ConsoleContent, type ConsoleEntry, type ConsoleTabId } from "./console.types";
import styles from "./RetroConsole.module.css";

/** Tabs of the terminal, in display order; their labels come from `ConsoleScreenStrings.tabs`. */
export const CONSOLE_TAB_IDS: ConsoleTabId[] = ["perfil", "stack", "log", "proyectos", "contacto"];

/** UI strings of the terminal in the page language (the records themselves are in `content`). */
export type ConsoleScreenStrings = Pick<ConsoleStrings, "tabs" | "tablistLabel" | "boot" | "skipBoot" | "empty"> &
  Pick<CommonStrings, "technologies" | "newTab">;

/** CRT power-on: the picture opens from a bright scan line, then settles. */
const POWER_ON: Keyframe[] = [
  { transform: "scaleY(0.012)", filter: "brightness(2.4)", opacity: 0.4 },
  { transform: "scaleY(1)", filter: "brightness(1.7)", opacity: 1, offset: 0.4 },
  { opacity: 0.45, offset: 0.55 },
  { opacity: 1, filter: "brightness(1.15)", offset: 0.7 },
  { transform: "scaleY(1)", filter: "brightness(1)", opacity: 1 },
];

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
  // The active node narrows its own tab to that one record (a stack layer, a
  // role or a project); any other tab lists all of its records.
  const node = activeNodeId && tabForNode(activeNodeId) === tab ? content.nodes[activeNodeId] : undefined;
  if (tab !== "stack") return { entries: node && tab !== "contacto" ? [node] : content.tabs[tab], summary: false };
  if (node) return { entries: [node], summary: false };
  return {
    entries: content.stackIndex.map((id) => content.nodes[id]).filter(Boolean),
    summary: true,
  };
};

/** Text of an entry in render order, so the typewriter can count it. */
const entryTexts = (entry: ConsoleEntry, summary: boolean): string[] =>
  summary
    ? [entry.title, entry.body?.[0] ?? ""]
    : [
        entry.title,
        ...(entry.meta ?? []),
        ...(entry.body ?? []),
        ...(entry.tags ?? []),
        ...(entry.links ?? []).flatMap((link) => [link.label, link.detail ?? ""]),
      ];

/**
 * Returns a function that renders each successive text block typed up to
 * `revealed` characters. Untyped text stays in the DOM (transparent) so the
 * layout never jumps and the copy stays selectable and readable by assistive
 * technology.
 */
const createTyper = (revealed: number) => {
  let offset = 0;
  return function typeText(text: string): ReactNode {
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
  };
};

const EntryView = ({
  entry,
  summary,
  type,
  strings,
}: {
  entry: ConsoleEntry;
  summary: boolean;
  type: (text: string) => ReactNode;
  strings: Pick<ConsoleScreenStrings, "technologies" | "newTab">;
}) => {
  if (summary) {
    return (
      <article className={styles.entry}>
        <h3 className={styles.title}>{type(entry.title)}</h3>
        {entry.body?.[0] && <p className={styles.body}>{type(entry.body[0])}</p>}
      </article>
    );
  }
  return (
    <article className={styles.entry}>
      <h3 className={styles.title}>{type(entry.title)}</h3>
      {entry.meta && entry.meta.length > 0 && (
        <p className={styles.meta}>
          {entry.meta.map((item) => (
            <span key={item} className={styles.metaItem}>
              {type(item)}
            </span>
          ))}
        </p>
      )}
      {entry.body?.map((paragraph, index) => (
        <p key={index} className={styles.body}>
          {type(paragraph)}
        </p>
      ))}
      {entry.tags && entry.tags.length > 0 && (
        <ul className={styles.tags} aria-label={strings.technologies}>
          {entry.tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {type(tag)}
            </li>
          ))}
        </ul>
      )}
      {entry.links && entry.links.length > 0 && (
        <ul className={styles.links}>
          {entry.links.map((link) => (
            <li key={link.href}>
              <a
                className={styles.link}
                href={link.href}
                {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {type(link.label)}
                {link.external && <span className={styles.visuallyHidden}>{strings.newTab}</span>}
              </a>
              {link.detail && <span className={styles.linkDetail}>{type(link.detail)}</span>}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
};

/** Runs the power-on flicker whenever the boot finishes or the active node changes. */
const usePowerOn = (
  target: RefObject<HTMLElement | null>,
  phase: BootPhase,
  activeNodeId: string | null,
  enabled: boolean,
) => {
  const powerOn = useCallback(() => {
    const element = target.current;
    if (!enabled || !element || typeof element.animate !== "function") return;
    element.animate(POWER_ON, { duration: 420, easing: "steps(12, end)" });
  }, [target, enabled]);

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
  const boot = useBootSequence(strings.boot.length, play, reducedMotion);
  const animate = play && !reducedMotion;

  const { entries, summary } = useMemo(
    () => selectEntries(content, activeTab, activeNodeId),
    [content, activeTab, activeNodeId],
  );
  const total = useMemo(
    () => entries.reduce((sum, entry) => sum + entryTexts(entry, summary).join("").length, 0),
    [entries, summary],
  );
  const revealed = useTypewriter(
    total,
    `${activeTab}|${activeNodeId ?? ""}`,
    animate && boot.phase === "done",
  );
  usePowerOn(innerRef, boot.phase, activeNodeId, animate);

  const tabId = (tab: ConsoleTabId) => `${idPrefix}-tab-${tab}`;
  const panelId = `${idPrefix}-panel`;
  const activeLabel = strings.tabs[activeTab];
  const typing = Number.isFinite(revealed);
  const type = createTyper(revealed);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = CONSOLE_TAB_IDS.indexOf(activeTab);
    const last = CONSOLE_TAB_IDS.length - 1;
    const next =
      event.key === "ArrowRight" ? (index + 1) % CONSOLE_TAB_IDS.length
      : event.key === "ArrowLeft" ? (index - 1 + CONSOLE_TAB_IDS.length) % CONSOLE_TAB_IDS.length
      : event.key === "Home" ? 0
      : event.key === "End" ? last
      : -1;
    if (next < 0) return;
    event.preventDefault();
    const nextTab = CONSOLE_TAB_IDS[next];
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
            {CONSOLE_TAB_IDS.map((tab, index) => {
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
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId(activeTab)}
            tabIndex={0}
            className={styles.panel}
          >
            {entries.length === 0 ? (
              <p className={styles.body}>{strings.empty}</p>
            ) : (
              entries.map((entry) => (
                <EntryView key={entry.id} entry={entry} summary={summary} type={type} strings={strings} />
              ))
            )}
            {!typing && animate && <span className={styles.cursorIdle} aria-hidden="true" />}
          </div>

          <p className={styles.status} aria-hidden="true">
            <span>SYS/{activeLabel}</span>
            <span className={styles.statusRule} />
            <span>UNIT-02</span>
          </p>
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
