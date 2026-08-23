import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./TopBar.css";

export interface TopBarProps {
  /** Brand slot; an `<a>`/`<Link>` inside is styled as the logo. */
  logo?: ReactNode;
  /** Nav links; `<a>`/`NavLink` children are styled as tactile nav buttons.
   *  A link with the `active` class (NavLink's default) gets the orange style. */
  nav?: ReactNode;
  /** Right side: auth buttons, theme toggle, ... */
  actions?: ReactNode;
  className?: string;
}

/**
 * Sticky leather-textured toolbar with stitching. Pass plain links or
 * react-router `NavLink`s into `nav` - they are styled via CSS.
 */
export function TopBar({ logo, nav, actions, className }: TopBarProps) {
  return (
    <header className={cx("rui-topbar", className)}>
      <div className="rui-topbar-left">
        {logo && <span className="rui-topbar-logo">{logo}</span>}
        {nav && <nav className="rui-topbar-nav">{nav}</nav>}
      </div>
      {actions && <div className="rui-topbar-right">{actions}</div>}
    </header>
  );
}
