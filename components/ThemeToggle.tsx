"use client";

import { useEffect, useState } from "react";

/**
 * Light/dark toggle. Theme is a single `light` class on <html>; default (no
 * class) is dark, matching the instrument-panel direction. The initial class is
 * set by an inline script in layout.tsx to avoid a flash, so this component only
 * reflects and updates state.
 */
export default function ThemeToggle() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    setLight(document.documentElement.classList.contains("light"));
  }, []);

  function toggle() {
    const next = !light;
    setLight(next);
    document.documentElement.classList.toggle("light", next);
    try {
      localStorage.setItem("theme", next ? "light" : "dark");
    } catch {
      /* ignore storage errors */
    }
  }

  return (
    <button
      onClick={toggle}
      aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
      className="rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs font-mono text-muted transition-colors hover:text-fg hover:border-faint"
    >
      {light ? "◐ dark" : "◑ light"}
    </button>
  );
}
