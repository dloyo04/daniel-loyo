"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ConsoleFallback } from "./ConsoleFallback";
import { ConsoleScreen, type ConsoleScreenStrings } from "./ConsoleScreen";
import { usePrefersReducedMotion, useInViewOnce, useWebGLSupport } from "./console.hooks";
import { CONSOLE_SCREEN_ASPECT, tabForNode, type ConsoleContent, type ConsoleTabId } from "./console.types";
import styles from "./RetroConsole.module.css";

// three.js stays out of the first load: fetched on the client, near the viewport.
const ConsoleScene = dynamic(() => import("./ConsoleScene"), { ssr: false, loading: () => null });

export interface RetroConsoleProps {
  content: ConsoleContent;
  /**
   * Node shown on the console: a diagram node (`mobile`, `api`, ... `terminal`),
   * a role (`role:<id>`) or a project (`project:<id>`).
   * Each change switches to that node's tab, turns the console toward the
   * visitor and flickers the CRT on.
   */
  activeNodeId?: string | null;
  /** Controlled tab. Leave undefined to let the console manage it. */
  activeTab?: ConsoleTabId;
  /** Initial tab when uncontrolled. */
  defaultTab?: ConsoleTabId;
  /** Tab picked by the visitor or requested by a node activation. */
  onTabChange?: (tab: ConsoleTabId) => void;
  /** Accessible name of the console region. */
  label: string;
  /** Terminal UI strings in the page language. */
  strings: ConsoleScreenStrings;
}

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Beige CRT console with the amber terminal. Server-rendered as the CSS
 * fallback with the full text; on the client the WebGL scene replaces it
 * once loaded, unless WebGL is unavailable or fails.
 */
export const RetroConsole = ({
  content,
  activeNodeId = null,
  activeTab,
  defaultTab = "perfil",
  onTabChange,
  label,
  strings,
}: RetroConsoleProps) => {
  const idPrefix = useId();
  const stageRef = useRef<HTMLDivElement>(null);
  const glScreenRef = useRef<HTMLDivElement>(null);
  const [glScreenWidth, setGlScreenWidth] = useState(0);
  const [ownTab, setOwnTab] = useState<ConsoleTabId>(defaultTab);
  const tab = activeTab ?? ownTab;

  const selectTab = useCallback(
    (next: ConsoleTabId) => {
      if (activeTab === undefined) setOwnTab(next);
      onTabChange?.(next);
    },
    [activeTab, onTabChange],
  );

  const [kick, setKick] = useState(0);
  const previousNode = useRef(activeNodeId);
  useEffect(() => {
    if (previousNode.current === activeNodeId) return;
    previousNode.current = activeNodeId;
    if (!activeNodeId) return;
    selectTab(tabForNode(activeNodeId));
    setKick((count) => count + 1);
  }, [activeNodeId, selectTab]);

  const [engaged, setEngaged] = useState(false);
  const engage = useCallback(() => setEngaged(true), []);
  const facing = activeNodeId !== null || engaged;

  const reducedMotion = usePrefersReducedMotion();
  const webgl = useWebGLSupport();
  const nearView = useInViewOnce(stageRef, { rootMargin: "400px 0px" });
  const inView = useInViewOnce(stageRef, { threshold: 0.35 });
  const [sceneReady, setSceneReady] = useState(false);
  const [sceneFailed, setSceneFailed] = useState(false);
  const markReady = useCallback(() => setSceneReady(true), []);
  const markFailed = useCallback(() => setSceneFailed(true), []);

  const loadScene = webgl === true && nearView && !sceneFailed;
  const showFallback = !loadScene || !sceneReady;

  const screenProps = {
    content,
    activeTab: tab,
    activeNodeId,
    onTabChange: selectTab,
    reducedMotion,
    onEngage: engage,
    strings,
  };

  return (
    <div
      ref={stageRef}
      role="region"
      aria-label={label}
      className={styles.stage}
      onPointerEnter={engage}
    >
      {loadScene && (
        <SceneBoundary onError={markFailed}>
          <div className={styles.canvas} data-ready={sceneReady}>
            <ConsoleScene
              screenRef={glScreenRef}
              onScreenWidth={setGlScreenWidth}
              facing={facing}
              kick={kick}
              reducedMotion={reducedMotion}
              onReady={markReady}
            />
            {/* The terminal stays in this React tree; the scene maps it onto the 3D glass. */}
            <div
              ref={glScreenRef}
              className={styles.glScreen}
              style={{ width: glScreenWidth, height: glScreenWidth / CONSOLE_SCREEN_ASPECT }}
            >
              {glScreenWidth > 0 && (
                <ConsoleScreen {...screenProps} idPrefix={`${idPrefix}-gl`} play={inView && sceneReady} />
              )}
            </div>
          </div>
        </SceneBoundary>
      )}
      {showFallback && (
        <ConsoleFallback facing={facing} reducedMotion={reducedMotion}>
          <ConsoleScreen {...screenProps} idPrefix={`${idPrefix}-css`} play={inView && !loadScene} />
        </ConsoleFallback>
      )}
    </div>
  );
};
