import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cx } from "../../cx";
import { IconMenu } from "../../icons";
import "./Sidebar.css";

export type SidebarTone = "neutral" | "danger" | "warning";

export interface SidebarProps {
  /** Brand slot; an `<a>`/`<Link>` inside is styled as the wordmark. */
  logo?: ReactNode;
  /** Primary navigation: `SidebarItem`s and `SidebarDivider`s. */
  nav: ReactNode;
  /** Sticky bottom group: settings, theme, a status line. */
  footer?: ReactNode;
  /**
   * Shown in the header only on phones, where the sidebar becomes a slim top
   * strip and the nav moves into a `TabBar`. The place for whatever does not
   * fit the bar's five tabs.
   */
  mobileActions?: ReactNode;
  /** Icon rail instead of the full width. Uncontrolled if omitted. */
  collapsed?: boolean;
  /** Called when the toggle is clicked. No toggle is rendered without it. */
  onToggle?: () => void;
  /** Accessible name of the `<nav>` landmark. */
  label?: string;
  className?: string;
}

/**
 * Leather-textured vertical navigation with stitching down its edge.
 *
 * Expanded it is 240px with labels; collapsed it is a 56px icon rail where
 * each item shows its label as a tooltip on hover and keyboard focus. The
 * collapse is a click on an explicit button, never a hover on the edge: a
 * hover strip sits in the cursor's path to the content and expands by
 * accident. Nothing here is hidden by default.
 *
 * Below 720px the same element turns into a slim top strip (logo and
 * `mobileActions`) and the nav is expected to live in a `TabBar`.
 */
export function Sidebar({
  logo,
  nav,
  footer,
  mobileActions,
  collapsed = false,
  onToggle,
  label = "Main",
  className,
}: SidebarProps) {
  return (
    <aside
      className={cx("rui-sidebar", collapsed && "rui-sidebar-collapsed", className)}
      data-collapsed={collapsed || undefined}
    >
      <div className="rui-sidebar-head">
        {logo && <span className="rui-sidebar-logo">{logo}</span>}
        {mobileActions && (
          <span className="rui-sidebar-mobile-actions">{mobileActions}</span>
        )}
        {onToggle && (
          <button
            type="button"
            className="rui-sidebar-toggle"
            onClick={onToggle}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expand navigation" : "Collapse navigation"}
            title={`${collapsed ? "Expand" : "Collapse"} navigation (Ctrl+B)`}
          >
            <IconMenu size={16} />
          </button>
        )}
      </div>
      {/* One landmark for the whole column: Settings in the footer is
          navigation too, and a screen-reader user should find it there. */}
      <nav className="rui-sidebar-body" aria-label={label}>
        <div className="rui-sidebar-nav">{nav}</div>
        {footer && <div className="rui-sidebar-foot">{footer}</div>}
      </nav>
    </aside>
  );
}

export type SidebarItemProps<T extends ElementType = "a"> = {
  /** Render as a different element/component, e.g. `as={NavLink}`. */
  as?: T;
  icon: ReactNode;
  /** The visible text; also the rail tooltip and the accessible name. */
  label: string;
  /** Trailing counters, hidden in the rail. Use `SidebarBadge`. */
  badge?: ReactNode;
  /**
   * Something needs attention. In the rail, where the badge is hidden, this
   * draws a dot on the icon so a failure is never silently out of view.
   */
  attention?: SidebarTone;
  /** Extra tooltip text for the rail, e.g. the count the hidden badge showed. */
  detail?: string;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "className">;

/**
 * One row of the sidebar. Polymorphic like `Button`: pass `as={NavLink}` and
 * the `active` class / `aria-current` it sets style the row as the lit
 * button. `as="button"` gives a row that acts (the theme toggle).
 */
export function SidebarItem<T extends ElementType = "a">(props: SidebarItemProps<T>) {
  const { as, icon, label, badge, attention, detail, className, ...rest } = props;
  const Component: ElementType = as ?? "a";
  return (
    <Component
      className={cx("rui-sidebar-item", className)}
      data-tooltip={detail ? `${label} — ${detail}` : label}
      data-attention={attention}
      // The badges are hidden from the name so it does not read "Activity21";
      // the detail says the same thing in words.
      aria-label={detail ? `${label}, ${detail}` : undefined}
      type={Component === "button" ? "button" : undefined}
      {...rest}
    >
      <span className="rui-sidebar-icon">{icon}</span>
      <span className="rui-sidebar-label">{label}</span>
      {badge && (
        <span className="rui-sidebar-badges" aria-hidden="true">
          {badge}
        </span>
      )}
    </Component>
  );
}

export interface SidebarBadgeProps {
  tone?: SidebarTone;
  children: ReactNode;
}

/** A small count pill for `SidebarItem`'s `badge` slot. */
export function SidebarBadge({ tone = "neutral", children }: SidebarBadgeProps) {
  return (
    <span className={cx("rui-sidebar-badge", `rui-sidebar-badge-${tone}`)}>
      {children}
    </span>
  );
}

/** A hairline between groups of items. Use sparingly; six items need one. */
export function SidebarDivider() {
  return <div className="rui-sidebar-divider" role="separator" />;
}

export interface SidebarStatusProps {
  /** Colour of the dot. */
  tone?: "ok" | "warning" | "danger";
  /** Full text, shown as the tooltip in the rail where only the dot remains. */
  children: ReactNode;
  title?: string;
}

/** Terminal-font status line for the footer: "api ok · worker 14s ago". */
export function SidebarStatus({ tone = "ok", children, title }: SidebarStatusProps) {
  return (
    <div
      className={cx("rui-sidebar-status", `rui-sidebar-status-${tone}`)}
      title={title}
      role="status"
    >
      <span className="rui-sidebar-status-dot" aria-hidden="true" />
      <span className="rui-sidebar-status-text">{children}</span>
    </div>
  );
}

export interface AppShellProps {
  /** A `Sidebar`. */
  sidebar: ReactNode;
  /** A `TabBar`, shown only below 720px. */
  tabBar?: ReactNode;
  /** The page. */
  children: ReactNode;
  className?: string;
}

/**
 * Sidebar beside the content on desktop; slim top strip, content, and a
 * bottom tab bar on phones. The grid's first column sizes to whatever width
 * the sidebar currently is, so collapsing needs no coordination.
 */
export function AppShell({ sidebar, tabBar, children, className }: AppShellProps) {
  return (
    <div className={cx("rui-shell", className)}>
      {sidebar}
      <div className="rui-shell-content">{children}</div>
      {tabBar}
    </div>
  );
}
