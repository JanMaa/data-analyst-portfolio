import Reveal from "@/components/Reveal/Reveal.jsx";
import styles from "./CaseStudy.module.css";

export default function CaseStudy({
  id,
  title,
  meta,
  problem,
  approach,
  outcomeStat,
  outcomeDetail,
  chart,
  chartLabel,
  chartNote,
}) {
  return (
    <Reveal className={styles.caseStudy}>
      <article aria-labelledby={id}>
        <h3 id={id}>{title}</h3>
        <p className={`${styles.meta} mono`}>{meta}</p>

        <span className={styles.label}>Problem</span>
        <p style={{ maxWidth: "var(--measure)" }}>{problem}</p>

        <span className={styles.label}>Approach</span>
        <p style={{ maxWidth: "var(--measure)" }}>{approach}</p>

        <div className={styles.chartWrap} aria-label={chartLabel}>
          {chart}
        </div>
        {chartNote && <p className={`${styles.chartNote} mono`}>{chartNote}</p>}

        <span className={styles.label}>Outcome</span>
        <p className={styles.outcome} style={{ maxWidth: "var(--measure)" }}>
          <span className="metric signal-text">{outcomeStat}</span> {outcomeDetail}
        </p>
      </article>
    </Reveal>
  );
}
