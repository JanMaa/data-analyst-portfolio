import { useMemo } from "react";
import { scaleLinear, scalePoint } from "d3-scale";
import { motion, useReducedMotion } from "motion/react";
import styles from "./BeforeAfterChart.module.css";

const WIDTH = 480;
const HEIGHT = 280;
const MARGIN = { top: 28, right: 24, bottom: 36, left: 44 };
const INNER_WIDTH = WIDTH - MARGIN.left - MARGIN.right;
const INNER_HEIGHT = HEIGHT - MARGIN.top - MARGIN.bottom;

export default function BeforeAfterChart({ before, after, yTicks, yFormat = (d) => d, unit, annotationLabel }) {
  const prefersReducedMotion = useReducedMotion();

  const { xScale, yScale, beforePoint, afterPoint } = useMemo(() => {
    const xScale = scalePoint().domain([before.label, after.label]).range([0, INNER_WIDTH]);
    const maxY = Math.max(before.value, after.value);
    const yScale = scaleLinear()
      .domain([0, maxY * 1.25])
      .range([INNER_HEIGHT, 0]);
    return {
      xScale,
      yScale,
      beforePoint: { x: xScale(before.label), y: yScale(before.value) },
      afterPoint: { x: xScale(after.label), y: yScale(after.value) },
    };
  }, [before, after]);

  const connectorPath = `M ${beforePoint.x} ${beforePoint.y} L ${afterPoint.x} ${afterPoint.y}`;

  return (
    <svg
      className={styles.chart}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={`Before and after comparison. ${annotationLabel}`}
    >
      <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>
        {yTicks.map((tick) => (
          <g key={tick} transform={`translate(0, ${yScale(tick)})`}>
            <line x2={INNER_WIDTH} className={styles.gridline} />
            <text x={-10} dy="0.32em" textAnchor="end" className={styles.axisLabel}>
              {yFormat(tick)}
            </text>
          </g>
        ))}

        {[before, after].map((d, i) => (
          <text
            key={d.label}
            x={xScale(d.label)}
            y={INNER_HEIGHT + 24}
            textAnchor={i === 0 ? "start" : "end"}
            className={styles.axisLabel}
          >
            {d.label}
          </text>
        ))}

        <motion.path
          d={connectorPath}
          className={styles.connector}
          initial={prefersReducedMotion ? false : { pathLength: 0 }}
          whileInView={prefersReducedMotion ? undefined : { pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.circle
          cx={beforePoint.x}
          cy={beforePoint.y}
          r={5}
          className={styles.pointBefore}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
        />
        <text
          x={beforePoint.x}
          y={beforePoint.y - 16}
          textAnchor="middle"
          className={`${styles.valueLabel} mono`}
        >
          {before.value}
          {unit}
        </text>

        <motion.circle
          cx={afterPoint.x}
          cy={afterPoint.y}
          r={6}
          className={styles.pointAfter}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0 }}
          whileInView={prefersReducedMotion ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.5 }}
        />
        <text
          x={afterPoint.x}
          y={afterPoint.y - 18}
          textAnchor="middle"
          className={`${styles.valueLabel} mono`}
        >
          {after.value}
          {unit}
        </text>

        <text
          x={afterPoint.x}
          y={Math.min(afterPoint.y, beforePoint.y) - 40}
          textAnchor="end"
          className={`${styles.annotation} mono`}
        >
          {annotationLabel}
        </text>
      </g>
    </svg>
  );
}
