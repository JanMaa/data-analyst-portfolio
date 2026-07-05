import { useMemo } from "react";
import { scaleBand, scaleLinear } from "d3-scale";
import { motion, useReducedMotion } from "motion/react";
import styles from "./AnnotatedBarChart.module.css";

const WIDTH = 680;
const HEIGHT = 320;
const MARGIN = { top: 24, right: 24, bottom: 36, left: 44 };
const INNER_WIDTH = WIDTH - MARGIN.left - MARGIN.right;
const INNER_HEIGHT = HEIGHT - MARGIN.top - MARGIN.bottom;

export default function AnnotatedBarChart({
  data,
  yTicks,
  yFormat = (d) => d,
  annotationIndex,
  annotationLabel,
}) {
  const prefersReducedMotion = useReducedMotion();

  const { xScale, yScale, bars } = useMemo(() => {
    const xScale = scaleBand()
      .domain(data.map((d) => d.label))
      .range([0, INNER_WIDTH])
      .padding(0.4);
    const maxY = Math.max(...data.map((d) => d.value));
    const yScale = scaleLinear()
      .domain([0, maxY * 1.15])
      .range([INNER_HEIGHT, 0]);
    return {
      xScale,
      yScale,
      bars: data.map((d) => ({
        ...d,
        x: xScale(d.label),
        y: yScale(d.value),
        width: xScale.bandwidth(),
        height: INNER_HEIGHT - yScale(d.value),
      })),
    };
  }, [data]);

  const annotation = annotationIndex != null ? bars[annotationIndex] : null;

  return (
    <svg
      className={styles.chart}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={`Bar chart. ${annotationLabel}`}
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

        {bars.map((d) => (
          <text
            key={d.label}
            x={d.x + d.width / 2}
            y={INNER_HEIGHT + 24}
            textAnchor="middle"
            className={styles.axisLabel}
          >
            {d.label}
          </text>
        ))}

        {bars.map((d, i) => (
          <motion.rect
            key={d.label}
            x={d.x}
            width={d.width}
            className={i === annotationIndex ? styles.barSignal : styles.bar}
            initial={prefersReducedMotion ? false : { y: INNER_HEIGHT, height: 0 }}
            whileInView={prefersReducedMotion ? undefined : { y: d.y, height: d.height }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{
              duration: 0.7,
              delay: prefersReducedMotion ? 0 : i * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
            {...(prefersReducedMotion ? { y: d.y, height: d.height } : {})}
          />
        ))}

        {annotation && (
          <text
            x={annotation.x + annotation.width / 2}
            y={annotation.y - 12}
            textAnchor="middle"
            className={`${styles.annotation} mono`}
          >
            {annotationLabel}
          </text>
        )}
      </g>
    </svg>
  );
}
