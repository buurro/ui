import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./Alert.css";

export type AlertVariant = "error" | "info" | "success" | "warning";

export interface AlertProps {
  variant?: AlertVariant;
  /** Bold first line. The children then explain what to do about it. */
  title?: ReactNode;
  /** Renders a dismiss button. */
  onDismiss?: () => void;
  /** Trailing slot for a call to action. */
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}

const ICON: Record<AlertVariant, string> = {
  error: "!",
  warning: "!",
  info: "i",
  success: "✓",
};

/**
 * Inline message block.
 *
 * Left-aligned body copy at a readable size: an alert usually has to carry a
 * path, a setting name or an instruction, none of which survive being centred
 * in a display face.
 */
export function Alert({
  variant = "info",
  title,
  onDismiss,
  action,
  children,
  className,
}: AlertProps) {
  return (
    <div
      role={variant === "error" ? "alert" : "status"}
      className={cx("rui-alert", `rui-alert-${variant}`, className)}
    >
      <span className="rui-alert-icon" aria-hidden="true">
        {ICON[variant]}
      </span>
      <div className="rui-alert-content">
        {title && <p className="rui-alert-title">{title}</p>}
        <div className="rui-alert-body">{children}</div>
        {action && <div className="rui-alert-action">{action}</div>}
      </div>
      {onDismiss && (
        <button
          type="button"
          className="rui-alert-dismiss"
          onClick={onDismiss}
          aria-label="Dismiss"
        >
          ×
        </button>
      )}
    </div>
  );
}
