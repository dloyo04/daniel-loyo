"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from "react";
import { LuArrowDown, LuArrowUp } from "react-icons/lu";
import type { ConsoleScreenStrings } from "../console/ConsoleScreen";
import { RetroConsole } from "../console/RetroConsole";
import { usePrefersReducedMotion } from "../console/console.hooks";
import { tabForNode, type ConsoleContent, type ConsoleEntry } from "../console/console.types";
import { CURRENT_SLOT_MS, WiringDiagram, type DiagramNodeLink } from "../heroSection/WiringDiagram";
import type { DiagramNodeId } from "../heroSection/wiringDiagram.data";
import { formatMessage, type DiagramStrings, type SequenceStrings } from "../i18n";
import { GridFrame } from "../shared/GridFrame";
import { SectionHeader } from "../shared/SectionHeader";
import { SignalButton } from "../shared/SignalButton";
import { arrivalTime, litLayerLabels, nodeStepIndex, switchDelays, type SequenceStep } from "./sequence.steps";
import styles from "./CircuitSequence.module.css";

const pad = (value: number) => String(value).padStart(2, "0");

/** Real text of one step: the same record the console shows, as an article. */
const StepArticle = ({
  entry,
  heading,
  technologiesLabel,
}: {
  entry: ConsoleEntry;
  heading: string;
  technologiesLabel: string;
}) => (
  <article className={styles.article}>
    <h3 className={styles.articleTitle}>{heading}</h3>
    {entry.meta && entry.meta.length > 0 && <p className={styles.articleMeta}>{entry.meta.join(" · ")}</p>}
    {entry.body?.map((paragraph, index) => (
      <p key={index} className={styles.articleBody}>
        {paragraph}
      </p>
    ))}
    {entry.tags && entry.tags.length > 0 && (
      <ul className={styles.articleTags} aria-label={technologiesLabel}>
        {entry.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    )}
  </article>
);

export interface CircuitSequenceProps {
  content: ConsoleContent;
  steps: SequenceStep[];
  /** Section number in the page's numbered headers. */
  number: number;
  strings: SequenceStrings;
  diagramLabels: DiagramStrings;
  /** Accessible name of the console region. */
  consoleLabel: string;
  consoleStrings: ConsoleScreenStrings;
}

/**
 * The pinned scroll sequence. A sticky stage holds the wiring diagram and the
 * console; the track below it is one step long per step, and the scroll
 * position picks the active step. Each step lights its part of the circuit,
 * sends the current along the connectors and puts its record on the console.
 *
 * Step 00 is the profile: the circuit is still dark and the console shows the
 * bio. Steps are numbered from 00, so the counter reads 00 / NN.
 *
 * Every step's text is also server-rendered as an article (visually hidden
 * while the stage runs, a plain list when scripting is off), so the content
 * is readable without the stage and by assistive technology and crawlers.
 */
export const CircuitSequence = ({
  content,
  steps,
  number,
  strings,
  diagramLabels,
  consoleLabel,
  consoleStrings,
}: CircuitSequenceProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const count = steps.length;
  // `from` is the previous step: the current travels from there to `index`.
  const [view, setView] = useState({ index: 0, from: 0 });
  const step = steps[view.index];

  const show = useCallback(
    (index: number) => setView((current) => (current.index === index ? current : { index, from: current.index })),
    [],
  );

  // Equal bands of the track's scroll range, one per step. The listener only
  // reads layout (once per frame) and React state changes only on a new step.
  const indexAt = useCallback(
    (progress: number) => Math.min(count - 1, Math.max(0, Math.floor(progress * count))),
    [count],
  );
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const track = trackRef.current;
      if (!track) return;
      const range = track.offsetHeight - window.innerHeight;
      show(indexAt(range > 0 ? -track.getBoundingClientRect().top / range : 0));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [indexAt, show]);

  /** Scrolls to the middle of a step's band, instantly: the circuit animates the change. */
  const goToStep = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;
      const target = Math.min(count - 1, Math.max(0, index));
      const top = track.getBoundingClientRect().top + window.scrollY;
      const range = track.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + (range * (target + 0.5)) / count, behavior: "instant" });
      show(target);
    },
    [count, show],
  );

  const targets = useMemo(() => nodeStepIndex(steps), [steps]);

  const nodeLinks = useMemo(() => {
    const links: Partial<Record<DiagramNodeId, DiagramNodeLink>> = {};
    for (const [nodeId, index] of Object.entries(targets) as [DiagramNodeId, number][]) {
      const target = steps[index];
      links[nodeId] = {
        href: `#${target.anchor}`,
        label: formatMessage(strings.goToStep, { number: pad(index), label: target.label }),
      };
    }
    return links;
  }, [steps, targets, strings.goToStep]);

  const handleNodeActivate = useCallback(
    (nodeId: DiagramNodeId, event: MouseEvent<Element>) => {
      const index = targets[nodeId];
      if (index === undefined) return;
      event.preventDefault();
      goToStep(index);
    },
    [goToStep, targets],
  );

  const circuit = useMemo(
    () => ({
      lit: step.lit,
      energized: step.energized,
      delays: switchDelays(steps[view.from], step, CURRENT_SLOT_MS),
    }),
    [step, steps, view.from],
  );

  // The console reacts once the current has reached the step's nodes: wire
  // fills, node lights, then the console turns, powers on and types. With
  // reduced motion the circuit switches at once, so the console does too.
  const reducedMotion = usePrefersReducedMotion();
  const [consoleNodeId, setConsoleNodeId] = useState(steps[0].nodeId);
  useEffect(() => {
    const wait = reducedMotion ? 0 : arrivalTime(circuit.delays, CURRENT_SLOT_MS);
    const timer = window.setTimeout(() => setConsoleNodeId(step.nodeId), wait);
    return () => window.clearTimeout(timer);
  }, [circuit.delays, reducedMotion, step.nodeId]);

  const layers = litLayerLabels(step, diagramLabels.nodes);
  const technologiesLabel = consoleStrings.technologies;
  const titleId = "sequence-title";

  return (
    <section aria-labelledby={titleId} className={styles.section}>
      <div ref={trackRef} className={styles.track}>
        <div className={styles.stage}>
          <GridFrame className={styles.frame}>
            <div className={styles.bar}>
              <SectionHeader id={titleId} number={number} label={strings.title} />
              <div className={styles.indicator}>
                <SignalButton
                  className={styles.stepButton}
                  aria-label={strings.previous}
                  disabled={view.index === 0}
                  onClick={() => goToStep(view.index - 1)}
                >
                  <LuArrowUp aria-hidden="true" />
                </SignalButton>
                <p className={styles.position}>
                  <span className={styles.positionNumber}>{pad(view.index)}</span>
                  <span className={styles.positionTotal}>/ {pad(count - 1)}</span>
                  <span className={styles.positionLabel}>{step.label}</span>
                </p>
                <SignalButton
                  className={styles.stepButton}
                  aria-label={strings.next}
                  disabled={view.index === count - 1}
                  onClick={() => goToStep(view.index + 1)}
                >
                  <LuArrowDown aria-hidden="true" />
                </SignalButton>
              </div>
            </div>

            <div className={styles.diagram}>
              <WiringDiagram
                labels={diagramLabels}
                variant="sequence"
                circuit={circuit}
                nodeLinks={nodeLinks}
                onNodeActivate={handleNodeActivate}
              />
              {/* One item per layer, each kept on one line: listed beside the inset, one line under the stage drawing. */}
              <p className={styles.readout}>
                <span className={styles.readoutKey}>{strings.layers}</span>
                {layers.length > 0 ? (
                  layers.map((layer, index) => (
                    <span key={layer} className={styles.readoutItem}>
                      {index > 0 && (
                        <span className={styles.readoutSeparator} aria-hidden="true">
                          /{" "}
                        </span>
                      )}
                      {layer}
                    </span>
                  ))
                ) : (
                  <span className={styles.readoutItem}>—</span>
                )}
              </p>
            </div>

            <div className={styles.console}>
              <RetroConsole
                content={content}
                activeNodeId={consoleNodeId}
                defaultTab={tabForNode(steps[0].nodeId)}
                label={consoleLabel}
                strings={consoleStrings}
              />
            </div>
          </GridFrame>
        </div>

        <ol className={styles.steps}>
          {steps.map((item, index) => {
            const entry = content.nodes[item.nodeId];
            return (
              <li key={item.anchor} id={item.anchor} className={styles.step}>
                {entry && (
                  <StepArticle
                    entry={entry}
                    heading={`${pad(index)} · ${item.kind === "profile" ? item.label : entry.title}`}
                    technologiesLabel={technologiesLabel}
                  />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};
