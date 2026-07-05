import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import ThemeToggle from "@/components/ThemeToggle/ThemeToggle.jsx";
import styles from "./Navbar.module.css";

const links = [
  { tick: "x1", label: "Work", href: "#work" },
  { tick: "x2", label: "Approach", href: "#approach" },
  { tick: "x3", label: "Toolbelt", href: "#toolbelt" },
  { tick: "x4", label: "About", href: "#about" },
  { tick: "x5", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <header className={styles.bar}>
        <div className={styles.inner}>
          <a href="#hero" className={styles.mark} onClick={() => setOpen(false)}>
            JM
          </a>

          <nav aria-label="Section">
            <ul className={styles.links}>
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className={`${styles.navLink} mono`}>
                    {link.tick} {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.right}>
            <ThemeToggle />
            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={open}
              aria-controls="mobile-nav-panel"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className={styles.menuBar} aria-hidden="true" />
              <span className={styles.menuBar} aria-hidden="true" />
              <span className={styles.menuBar} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-panel"
            className={styles.mobilePanel}
            initial={prefersReducedMotion ? false : { height: 0 }}
            animate={{ height: "auto" }}
            exit={prefersReducedMotion ? undefined : { height: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <ul className={styles.mobileLinks}>
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="mono" onClick={() => setOpen(false)}>
                    {link.tick} {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
