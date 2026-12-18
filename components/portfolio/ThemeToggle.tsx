"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const toggleStyle = {
  width: "36px",
  height: "36px",
  borderRadius: "50%",
  background: "transparent",
  border: "1px solid var(--color-navbar-border)",
  color: "var(--color-text-primary)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "1rem",
  lineHeight: 1,
  cursor: "pointer",
  transition: "border-color 0.2s, background 0.2s",
} as const;

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const storedTheme = document.documentElement.dataset.theme;
      if (storedTheme === "light" || storedTheme === "dark") {
        setTheme(storedTheme);
        return;
      }

      setTheme(
        window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark",
      );
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = next;
    localStorage.setItem("kura-theme", next);
    setTheme(next);
  };

  return (
    <>
      <button
        aria-label="Toggle theme"
        aria-pressed={theme === "light"}
        className="kura-theme-toggle"
        onClick={toggle}
        style={toggleStyle}
        type="button"
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>
      <style>{`
        .kura-theme-toggle:hover {
          border-color: var(--color-accent);
          background: var(--navbar-hover-background);
        }
      `}</style>
    </>
  );
}
