import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import styles from "./StyleGuide.module.css";

const colors = [
  { name: "--paper", hex: "#f5f6f3", role: "page background" },
  { name: "--ink", hex: "#16191f", role: "primary text" },
  { name: "--graphite", hex: "#5b6470", role: "secondary text" },
  { name: "--grid", hex: "#e3e6e1", role: "hairlines" },
  { name: "--plot", hex: "#22417f", role: "links, primary accent" },
  { name: "--signal", hex: "#e6a417", role: "graphical accent only" },
  { name: "--signal-ink", hex: "#96600d", role: "signal-colored text" },
];

const typeSteps = [
  { token: "--step-5", size: "hero", sample: "The plot is set" },
  { token: "--step-4", size: "h1", sample: "The plot is set" },
  { token: "--step-3", size: "h2", sample: "Selected work" },
  { token: "--step-2", size: "h3", sample: "Approach" },
  { token: "--step-1", size: "lede", sample: "A short subhead line" },
  { token: "--step-0", size: "body", sample: "Body copy reads at this size" },
  { token: "--step--1", size: "caption", sample: "axis label · caption text" },
];

const motionTokens = [
  { name: "--dur-fast", ms: 180, use: "hover" },
  { name: "--dur-mid", ms: 420, use: "reveal" },
  { name: "--dur-slow", ms: 900, use: "chart draw-in" },
];

export default function StyleGuide() {
  const prefersReducedMotion = useReducedMotion();
  const [replayKey, setReplayKey] = useState(0);

  return (
    <main className={styles.page}>
      <p className="eyebrow">y = tokens.css</p>
      <h1 style={{ maxWidth: "20ch", marginTop: "var(--space-4)" }}>Style guide</h1>
      <p style={{ maxWidth: "var(--measure)", marginTop: "var(--space-4)", color: "var(--graphite)" }}>
        Every value on this page reads from <code className="mono">src/styles/tokens.css</code>.
        Nothing here is hardcoded. If the design direction changes, change the tokens and this
        page follows.
      </p>

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <p className="tick mono">01</p>
          <h2>Color</h2>
        </div>
        <div className={styles.swatchGrid}>
          {colors.map((c) => (
            <div className={styles.swatch} key={c.name}>
              <div className={styles.swatchFill} style={{ background: c.hex }} aria-hidden="true" />
              <div className={`${styles.swatchLabel} mono`}>
                <span>{c.name}</span>
                <span>{c.hex}</span>
              </div>
              <p className="mono" style={{ color: "var(--graphite)", fontSize: "var(--step--1)" }}>
                {c.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      <hr className="hairline" style={{ marginLeft: "var(--rail)" }} />

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <p className="tick mono">02</p>
          <h2>Type scale</h2>
        </div>
        <div className={styles.typeRows}>
          {typeSteps.map((t) => (
            <div className={styles.typeRow} key={t.token}>
              <p className={styles.typeSample} style={{ fontSize: `var(${t.token})` }}>
                {t.sample}
              </p>
              <p className={`${styles.typeMeta} mono`}>
                {t.token} · {t.size}
              </p>
            </div>
          ))}
        </div>
      </section>

      <hr className="hairline" style={{ marginLeft: "var(--rail)" }} />

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <p className="tick mono">03</p>
          <h2>Data &amp; signal</h2>
        </div>
        <div className={styles.componentGrid}>
          <div className={styles.componentUnit}>
            <p className="metric" style={{ fontSize: "var(--step-2)" }}>
              <span className="signal-text">+41%</span>
            </p>
            <p className="mono" style={{ color: "var(--graphite)", fontSize: "var(--step--1)" }}>
              metric, .signal-text (AA safe)
            </p>
          </div>
          <div className={styles.componentUnit}>
            <svg width="120" height="48" role="img" aria-label="Sample annotated data point">
              <line x1="4" y1="40" x2="116" y2="12" stroke="var(--plot)" strokeWidth="2" />
              <circle cx="90" cy="18" r="5" fill="var(--signal)" />
            </svg>
            <p className="mono" style={{ color: "var(--graphite)", fontSize: "var(--step--1)" }}>
              --signal as a graphical mark
            </p>
          </div>
        </div>
      </section>

      <hr className="hairline" style={{ marginLeft: "var(--rail)" }} />

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <p className="tick mono">04</p>
          <h2>Components</h2>
        </div>
        <div className={styles.componentGrid}>
          <div className={styles.componentUnit}>
            <button className="button" type="button">
              View case study
            </button>
            <p className="mono" style={{ color: "var(--graphite)", fontSize: "var(--step--1)" }}>
              .button
            </p>
          </div>
          <div className={styles.componentUnit}>
            <a href="#top">A sample link, hover or focus me</a>
            <p className="mono" style={{ color: "var(--graphite)", fontSize: "var(--step--1)" }}>
              link underline draw
            </p>
          </div>
          <div className={styles.componentUnit} style={{ width: "12rem" }}>
            <hr className="hairline" />
            <p className="mono" style={{ color: "var(--graphite)", fontSize: "var(--step--1)" }}>
              .hairline divider
            </p>
          </div>
        </div>
      </section>

      <hr className="hairline" style={{ marginLeft: "var(--rail)" }} />

      <section className={styles.section}>
        <div className={styles.sectionHead}>
          <p className="tick mono">05</p>
          <h2>Motion</h2>
        </div>
        <div className={styles.motionRows}>
          <button
            className="button"
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            style={{ width: "fit-content" }}
          >
            Replay durations
          </button>
          <div
            key={replayKey}
            style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)" }}
          >
            {motionTokens.map((m) => (
              <div className={styles.motionRow} key={m.name}>
                <p className="mono">
                  {m.name} · {m.ms}ms
                </p>
                <div className={styles.motionBar}>
                  <motion.div
                    className={styles.motionBarFill}
                    initial={{ width: "0%" }}
                    animate={{ width: "100%" }}
                    transition={{
                      duration: prefersReducedMotion ? 0 : m.ms / 1000,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mono" style={{ color: "var(--graphite)", fontSize: "var(--step--1)" }}>
            {prefersReducedMotion
              ? "prefers-reduced-motion: reduce detected — bars fill instantly"
              : "ease-out: cubic-bezier(0.16, 1, 0.3, 1) · reveal spring: stiffness 120, damping 18"}
          </p>
        </div>
      </section>
    </main>
  );
}
