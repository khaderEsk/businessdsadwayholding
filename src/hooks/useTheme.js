import { useEffect, useState } from "react";

const systemPrefersDark = () => matchMedia("(prefers-color-scheme: dark)").matches;

/** Follows the system theme until the visitor toggles it manually. */
export default function useTheme() {
  const [theme, setTheme] = useState(null);

  useEffect(() => {
    if (theme) document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((current) => {
      const isDark = (current ?? (systemPrefersDark() ? "dark" : "light")) === "dark";
      return isDark ? "light" : "dark";
    });

  return { toggleTheme };
}
