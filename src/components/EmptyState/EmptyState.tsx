import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./EmptyState.css";

export interface EmptyStateProps {
  /** Large icon shown dimmed above the message. Decorative — never announced. */
  icon?: ReactNode;
  /** Short headline. The message below explains what to do about it. */
  title?: ReactNode;
  /** Call to action. An empty state that offers no next step is a dead end. */
  action?: ReactNode;
  /** Half the padding — for an empty state inside a card or a small panel. */
  compact?: boolean;
  children?: ReactNode;
  className?: string;
}

/** Dashed-border empty state with a dimmed icon and terminal-font message. */
export function EmptyState({
  icon,
  title,
  action,
  compact,
  children,
  className,
}: EmptyStateProps) {
  return (
    <div className={cx("rui-empty-state", compact && "rui-empty-state-compact", className)}>
      {icon && (
        <div className="rui-empty-state-icon" aria-hidden="true">
          {icon}
        </div>
      )}
      {title && <p className="rui-empty-state-title">{title}</p>}
      {children && <p className="rui-empty-state-body">{children}</p>}
      {action && <div className="rui-empty-state-action">{action}</div>}
    </div>
  );
}
