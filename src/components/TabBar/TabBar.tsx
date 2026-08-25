import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cx } from "../../cx";
import "./TabBar.css";

export interface TabBarProps {
  /** Up to five `TabBarItem`s. More do not fit a phone at a usable size. */
  children: ReactNode;
  /** Accessible name of the `<nav>` landmark. */
  label?: string;
  className?: string;
}

/**
 * Fixed bottom navigation for phones, shown only below 720px. Labelled icons
 * within thumb reach, always visible — a drawer behind a hamburger costs
 * roughly half the navigation's use. Pair with `Sidebar`, which turns into a
 * slim top strip at the same breakpoint.
 */
export function TabBar({ children, label = "Main", className }: TabBarProps) {
  return (
    <nav className={cx("rui-tabbar", className)} aria-label={label}>
      {children}
    </nav>
  );
}

export type TabBarItemProps<T extends ElementType = "a"> = {
  as?: T;
  icon: ReactNode;
  label: string;
  /** Draw an attention dot on the icon. */
  attention?: "neutral" | "danger" | "warning";
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

/** One tab. Pass `as={NavLink}`; `.active` / `aria-current` light it up. */
export function TabBarItem<T extends ElementType = "a">(props: TabBarItemProps<T>) {
  const { as, icon, label, attention, className, ...rest } = props;
  const Component: ElementType = as ?? "a";
  return (
    <Component
      className={cx("rui-tabbar-item", className)}
      data-attention={attention}
      {...rest}
    >
      <span className="rui-tabbar-icon">{icon}</span>
      <span className="rui-tabbar-label">{label}</span>
    </Component>
  );
}
