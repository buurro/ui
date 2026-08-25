import { useCallback, useEffect, useState } from "react";

const KEY = "sidebarCollapsed";

/** Below this the rail is the default; a saved choice always wins. */
const AUTO_RAIL_QUERY = "(max-width: 1100px)";

/**
 * Whether the Sidebar is an icon rail, persisted to localStorage
 * ("sidebarCollapsed"), like `useDarkMode`. With nothing saved, narrow
 * windows start collapsed so a 240px sidebar never squeezes the content.
 *
 * Ctrl/Cmd+B toggles it, the shortcut shadcn and Logfire both settled on,
 * unless focus is in a text field.
 */
export function useSidebarCollapsed() {
  const [collapsed, setCollapsed] = useState(() => {
    const saved = localStorage.getItem(KEY);
    if (saved !== null) {
      return saved === "true";
    }
    return window.matchMedia(AUTO_RAIL_QUERY).matches;
  });

  const toggle = useCallback(() => {
    setCollapsed((prev) => {
      const next = !prev;
      localStorage.setItem(KEY, String(next));
      return next;
    });
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return;
      if (event.key !== "b" && event.key !== "B") return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable]")) return;
      event.preventDefault();
      toggle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [toggle]);

  return { collapsed, toggle };
}
