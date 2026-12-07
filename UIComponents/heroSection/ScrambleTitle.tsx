"use client";

import { useEffect, useState } from "react";

const DIGITS = "0123456789";
const INITIAL_DURATION_MS = 950;
const INITIAL_STEP_MS = 45;
const GLITCH_INTERVAL_MS = 3200;
const GLITCH_STEPS = 3;
const GLITCH_STEP_MS = 75;

const randomDigit = () => DIGITS[Math.floor(Math.random() * DIGITS.length)];

/**
 * Decodes `text` from numeric glyphs to the final name on mount, then
 * periodically cycles 1 or 2 letters through digits and back.
 * Respects `prefers-reduced-motion` and keeps the real string accessible.
 */
export const ScrambleTitle = ({ text }: { text: string }) => {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const letterIndices = text
      .split("")
      .map((char, index) => (char !== " " ? index : -1))
      .filter((index) => index >= 0);

    let frame = 0;
    let lastTick = 0;
    let intervalId: ReturnType<typeof setInterval> | undefined;
    const timeoutIds: ReturnType<typeof setTimeout>[] = [];
    const start = performance.now();

    const startPeriodicGlitch = () => {
      if (letterIndices.length === 0) return;
      intervalId = setInterval(() => {
        const count = Math.min(letterIndices.length, Math.random() < 0.5 ? 1 : 2);
        const picked = new Set<number>();
        while (picked.size < count) {
          picked.add(letterIndices[Math.floor(Math.random() * letterIndices.length)]);
        }

        for (let step = 0; step < GLITCH_STEPS; step++) {
          timeoutIds.push(
            setTimeout(() => {
              setDisplay(
                text
                  .split("")
                  .map((char, index) => (picked.has(index) ? randomDigit() : char))
                  .join(""),
              );
            }, step * GLITCH_STEP_MS),
          );
        }

        timeoutIds.push(
          setTimeout(() => {
            setDisplay(text);
          }, GLITCH_STEPS * GLITCH_STEP_MS),
        );
      }, GLITCH_INTERVAL_MS);
    };

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / INITIAL_DURATION_MS);

      if (progress >= 1) {
        setDisplay(text);
        startPeriodicGlitch();
        return;
      }

      if (now - lastTick >= INITIAL_STEP_MS) {
        lastTick = now;
        const lockedCount = Math.floor(progress * text.length);
        const next = text
          .split("")
          .map((char, index) => {
            if (char === " " || index < lockedCount) return char;
            return randomDigit();
          })
          .join("");
        setDisplay(next);
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      if (intervalId) clearInterval(intervalId);
      for (const id of timeoutIds) clearTimeout(id);
    };
  }, [text]);

  return (
    <>
      <span aria-hidden="true" style={{ fontVariantNumeric: "tabular-nums" }}>
        {display}
      </span>
      <span
        style={{
          position: "absolute",
          width: 1,
          height: 1,
          overflow: "hidden",
          clipPath: "inset(50%)",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </span>
    </>
  );
};
