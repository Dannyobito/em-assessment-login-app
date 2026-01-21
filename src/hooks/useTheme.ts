import { useState, useEffect } from "react";
import type { Theme } from "../types";

const getSystemTheme = (): Theme =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

export const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(getSystemTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) => (current === "dark" ? "light" : "dark"));
  };

  const getThemeIcon = () => (theme === "dark" ? "🌙" : "☀️");

  return { theme, toggleTheme, getThemeIcon };
};

