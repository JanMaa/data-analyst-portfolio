import styles from "./Section.module.css";

export default function Section({ id, tick, divider = true, ariaLabelledBy, children }) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledBy}
      className={`${styles.section} ${divider ? styles.divider : ""}`}
    >
      <div className={styles.rail}>
        {tick && (
          <p className={`${styles.tick} mono`} aria-hidden="true">
            {tick}
          </p>
        )}
      </div>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
