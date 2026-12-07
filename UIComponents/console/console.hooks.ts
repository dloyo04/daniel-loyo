"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

const subscribeReducedMotion = (onChange: () => void) => {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/** `prefers-reduced-motion`, false on the server. */
export const usePrefersReducedMotion = () =>
  useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );

/** True once the element has come within `rootMargin` of the viewport; it never resets. */
export const useInViewOnce = (
  ref: RefObject<Element | null>,
  { rootMargin = "0px", threshold = 0 }: { rootMargin?: string; threshold?: number } = {},
) => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || inView) return;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, inView, rootMargin, threshold]);

  return inView;
};

/** Whether this browser can create a WebGL context; null until checked on the client. */
export const useWebGLSupport = () => {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      setSupported(Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl")));
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
};

const TYPE_MS_PER_CHAR = 9;
const TYPE_MIN_MS = 240;
const TYPE_MAX_MS = 1100;

/** Later runs type only a short heading, capped so a record reads within about a second. */
const QUICK_MS_PER_CHAR = 7;
const QUICK_MIN_MS = 120;
const QUICK_MAX_MS = 420;

export interface TypewriterTiming {
  /** Hold before the first run types when it starts with a node change (the console turns and powers on). */
  nodeDelayMs?: number;
  /** Characters typed by every later run (the leading heading); the rest is shown at once. */
  quickTotal?: number;
  /** Hold before a later run types when it starts with a node change (the picture opens). */
  quickDelayMs?: number;
}

/**
 * Number of characters revealed by the typewriter. Restarts whenever `runKey`
 * or `nodeKey` changes while enabled; `Infinity` means everything is shown.
 *
 * The first run is the rehearsed reveal: the whole page types, held back by
 * `nodeDelayMs` when it starts with a node change. Every later run types only
 * `quickTotal` characters, quickly, then shows the rest at once. A new run
 * cancels the one in flight, so skipped records never finish typing late.
 */
export const useTypewriter = (
  total: number,
  runKey: string,
  nodeKey: string,
  enabled: boolean,
  { nodeDelayMs = 0, quickTotal = total, quickDelayMs = 0 }: TypewriterTiming = {},
) => {
  const [revealed, setRevealed] = useState(Number.POSITIVE_INFINITY);
  const previousNode = useRef(nodeKey);
  const hasRun = useRef(false);

  useEffect(() => {
    const nodeChanged = previousNode.current !== nodeKey;
    previousNode.current = nodeKey;
    if (!enabled || total === 0) {
      setRevealed(Number.POSITIVE_INFINITY);
      return;
    }
    const focal = !hasRun.current;
    hasRun.current = true;
    const typed = focal ? total : Math.min(quickTotal, total);
    if (typed === 0) {
      setRevealed(Number.POSITIVE_INFINITY);
      return;
    }
    const duration = focal
      ? Math.min(TYPE_MAX_MS, Math.max(TYPE_MIN_MS, typed * TYPE_MS_PER_CHAR))
      : Math.min(QUICK_MAX_MS, Math.max(QUICK_MIN_MS, typed * QUICK_MS_PER_CHAR));
    const delay = nodeChanged ? (focal ? nodeDelayMs : quickDelayMs) : 0;
    const start = performance.now() + delay;
    let frame = 0;
    setRevealed(0);
    const tick = (now: number) => {
      const progress = Math.max(0, now - start) / duration;
      if (progress >= 1) {
        setRevealed(Number.POSITIVE_INFINITY);
        return;
      }
      setRevealed(Math.floor(progress * typed));
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [runKey, nodeKey, enabled, total, nodeDelayMs, quickTotal, quickDelayMs]);

  return revealed;
};

const BOOT_STORAGE_KEY = "dl-console-booted";
const BOOT_LINE_MS = 170;

export type BootPhase = "idle" | "booting" | "done";

const readBooted = () => {
  try {
    return window.sessionStorage.getItem(BOOT_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
};

const markBooted = () => {
  try {
    window.sessionStorage.setItem(BOOT_STORAGE_KEY, "1");
  } catch {
    // Storage blocked: the boot simply runs again next time.
  }
};

/**
 * Boot sequence that runs once per browser session. Stays `idle` until
 * `enabled`, then either skips straight to `done` (already booted, or
 * `skipBoot`) or reveals `lineCount` lines before finishing.
 */
export const useBootSequence = (lineCount: number, enabled: boolean, skipBoot: boolean) => {
  const [phase, setPhase] = useState<BootPhase>("idle");
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (!enabled || phase !== "idle") return;
    if (skipBoot || readBooted()) {
      setPhase("done");
      return;
    }
    markBooted();
    setPhase("booting");
  }, [enabled, phase, skipBoot]);

  useEffect(() => {
    if (phase !== "booting") return;
    // Two extra ticks hold the last line before the screen switches over.
    if (shown >= lineCount + 2) {
      setPhase("done");
      return;
    }
    const timer = window.setTimeout(() => setShown((count) => count + 1), BOOT_LINE_MS);
    return () => window.clearTimeout(timer);
  }, [phase, shown, lineCount]);

  const skip = () => setPhase("done");

  return { phase, shown, skip };
};
