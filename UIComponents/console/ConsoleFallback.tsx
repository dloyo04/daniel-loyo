import type { ReactNode } from "react";
import styles from "./RetroConsole.module.css";

export interface ConsoleFallbackProps {
  /** The console screen, identical to the one mounted in the WebGL scene. */
  children: ReactNode;
  facing: boolean;
  reducedMotion: boolean;
}

const GRILLE_LINES = 5;

/**
 * CSS rendition of the console: shown on the server, while the WebGL scene
 * loads, and when WebGL is unavailable. Same proportions as the 3D model, a
 * slight CSS-3D turn on wide screens that faces the visitor once engaged.
 */
export const ConsoleFallback = ({ children, facing, reducedMotion }: ConsoleFallbackProps) => {
  return (
    <div className={styles.fallback} data-facing={facing} data-reduced={reducedMotion}>
      <div className={styles.chassis}>
        <div className={styles.bezel}>
          <div className={styles.screenSlot}>{children}</div>
        </div>
        <div className={styles.lower} aria-hidden="true">
          <div className={styles.grille}>
            {Array.from({ length: GRILLE_LINES }, (_, index) => (
              <span key={index} />
            ))}
          </div>
          <div className={styles.drive}>
            <span className={styles.led} />
            <span className={styles.slot} />
          </div>
        </div>
        <div className={styles.foot} aria-hidden="true" />
      </div>
    </div>
  );
};
