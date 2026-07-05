import { useEffect, useState } from "react";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme || "dark"
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {
      // storage unavailable (private mode, etc.) — theme still applies for this load
    }
  }, [theme]);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? "Dark mode on, switch to light mode" : "Light mode on, switch to dark mode"}
      className={styles.track}
      onClick={() => setTheme(isDark ? "light" : "dark")}
    >
      <span className={styles.knob} aria-hidden="true" />
    </button>
  );
}
