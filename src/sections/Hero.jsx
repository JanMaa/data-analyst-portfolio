import { motion, useReducedMotion } from "motion/react";
import Section from "@/components/Section/Section.jsx";
import Crosshair from "@/components/Crosshair/Crosshair.jsx";
import styles from "./Hero.module.css";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

function useHeroVariants() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) {
    return { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.3 } } };
  }
  return {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 120, damping: 18 },
    },
  };
}

export default function Hero() {
  const item = useHeroVariants();

  return (
    <Section id="hero" tick="y5" divider={false} ariaLabelledBy="hero-heading">
      <motion.div initial="hidden" animate="show" variants={container}>
        <motion.p className="eyebrow" variants={item}>
          Janric Malate · Data Analyst
        </motion.p>
        <motion.h1
          id="hero-heading"
          style={{ maxWidth: "16ch", marginTop: "var(--space-4)" }}
          variants={item}
        >
          I migrate and govern the reporting systems finance teams stake real decisions on.
        </motion.h1>
        <motion.div variants={item}>
          <p
            className="mono"
            style={{ color: "var(--graphite)", marginTop: "var(--space-6)" }}
          >
            800+ dashboards moved during an enterprise transition, zero broken numbers.
          </p>
          <Crosshair>
            {(pos) => (
              <div className={styles.plotField} aria-hidden="true">
                <p className={`${styles.readout} mono`}>
                  x:{pos.x.toFixed(2)}&nbsp;&nbsp;y:{pos.y.toFixed(2)}
                </p>
              </div>
            )}
          </Crosshair>
        </motion.div>
      </motion.div>
    </Section>
  );
}
