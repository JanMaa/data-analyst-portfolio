import { useCallback, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import styles from "./Crosshair.module.css";

const CENTER = { x: 0.5, y: 0.5 };

/**
 * Renders a pointer-following crosshair across its full bounding box and hands
 * the current normalized position (0..1) to `children` so callers can render a
 * matching mono coordinate readout wherever it belongs.
 */
export default function Crosshair({ children }) {
  const fieldRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const [pos, setPos] = useState(CENTER);

  const handleMove = useCallback((event) => {
    const rect = fieldRef.current.getBoundingClientRect();
    const x = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
    const y = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);
    setPos({ x, y });
  }, []);

  const handleLeave = useCallback(() => setPos(CENTER), []);

  return (
    <div
      ref={fieldRef}
      className={styles.field}
      onPointerMove={prefersReducedMotion ? undefined : handleMove}
      onPointerLeave={prefersReducedMotion ? undefined : handleLeave}
    >
      <div className={styles.lineV} style={{ left: `${pos.x * 100}%` }} aria-hidden="true" />
      <div className={styles.lineH} style={{ top: `${pos.y * 100}%` }} aria-hidden="true" />
      {children(pos)}
    </div>
  );
}
