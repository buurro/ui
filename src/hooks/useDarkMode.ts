import { useEffect, useState } from "react";

/**
 * Dark mode state persisted to localStorage ("darkMode" key), falling back to
 * the OS preference. Sets `data-theme="dark" | "light"` on <html>, which is
 * what all retro-ui styles key off.
 *
 * To avoid a flash of the wrong theme on load, replicate the attribute-setting
 * logic in a blocking inline <script> in your index.html.
 */
export function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("darkMode");
    if (saved !== null) {
      return saved === "true";
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    localStorage.setItem("darkMode", String(isDark));
    document.documentElement.setAttribute("data-theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggle = () => setIsDark((prev) => !prev);

  return { isDark, toggle };
}
