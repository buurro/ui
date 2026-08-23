import type { ElementType, ReactNode } from "react";
import { cx } from "../../cx";
import "./Typography.css";

export interface TypographyProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
}

/** Press Start 2P pixel-font heading. */
export function DisplayHeading({ as, children, className }: TypographyProps) {
  const Component: ElementType = as ?? "h2";
  return <Component className={cx("rui-display-heading", className)}>{children}</Component>;
}

/** Large VT323 terminal-style text, for numbers and data displays. */
export function TerminalText({ as, children, className }: TypographyProps) {
  const Component: ElementType = as ?? "span";
  return <Component className={cx("rui-terminal-text", className)}>{children}</Component>;
}
