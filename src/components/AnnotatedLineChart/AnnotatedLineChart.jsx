import { useMemo } from "react";
import { scaleLinear, scalePoint } from "d3-scale";
import { line as d3Line, curveMonotoneX } from "d3-shape";
import { motion, useReducedMotion } from "motion/react";
import styles from "./AnnotatedLineChart.module.css";

const WIDTH = 680;
const HEIGHT = 320;
const MARGIN = { top: 24, right: 24, bottom: 36, left: 44 };
const INNER_WIDTH = WIDTH - MARGIN.left - MARGIN.right;
const INNER_HEIGHT = HEIGHT - MARGIN.top - MARGIN.bottom;

export default function AnnotatedLineChart({
  data,
  yTicks,
  yFormat = (d) => d,
  annotationIndex,
  annotationLabel,
}) {
  const prefersReducedMotion = useReducedMotion();

  const { yScale, path, points } = useMemo(() => {
    const xScale = scalePoint()
      .domain(data.map((d) => d.label))
      .range([0, INNER_WIDTH]);
    const maxY = Math.max(...data.map((d) => d.value));
    const yScale = scaleLinear()
      .domain([0, maxY * 1.08])
      .range([INNER_HEIGHT, 0]);
    const lineGen = d3Line()
      .x((d) => xScale(d.label))
      .y((d) => yScale(d.value))
      .curve(curveMonotoneX);
    return {
      yScale,
      path: lineGen(data),
      points: data.map((d) => ({ ...d, cx: xScale(d.label), cy: yScale(d.value) })),
    };
  }, [data]);

  const annotation = annotationIndex != null ? points[annotationIndex] : null;

  return (
    <svg
      className={styles.chart}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={`Line chart. ${annotationLabel}`}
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

        {points.map((d) => (
          <text
            key={d.label}
            x={d.cx}
            y={INNER_HEIGHT + 24}
            textAnchor="middle"
            className={styles.axisLabel}
          >
            {d.label}
          </text>
        ))}

        <motion.path
          d={path}
          className={styles.line}
          initial={prefersReducedMotion ? false : { pathLength: 0 }}
          whileInView={prefersReducedMotion ? undefined : { pathLength: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />

        <motion.g
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView={prefersReducedMotion ? undefined : "show"}
          viewport={{ once: true, amount: 0.6 }}
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } },
          }}
        >
          {points.map((d, i) => (
            <motion.circle
              key={d.label}
              cx={d.cx}
              cy={d.cy}
              r={i === annotationIndex ? 5 : 3}
              className={i === annotationIndex ? styles.pointSignal : styles.point}
              variants={{
                hidden: { opacity: 0, scale: 0 },
                show: { opacity: 1, scale: 1 },
              }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            />
          ))}
        </motion.g>

        {annotation && (
          <text
            x={annotation.cx}
            y={annotation.cy - 14}
            textAnchor="end"
            className={`${styles.annotation} mono`}
          >
            {annotationLabel}
          </text>
        )}
      </g>
    </svg>
  );
}
