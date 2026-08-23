import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./Toast.css";

export type ToastTone = "success" | "error" | "info";

export interface ToastProps {
  tone?: ToastTone;
  children: ReactNode;
  /** Render a dismiss button. Omit for toasts that only ever auto-expire. */
  onDismiss?: () => void;
  className?: string;
}

const ICON: Record<ToastTone, string> = {
  success: "✓",
  error: "!",
  info: "i",
};

/** One notification. Pair with `ToastViewport` for stacking and live regions. */
export function Toast({ tone = "info", children, onDismiss, className }: ToastProps) {
  return (
    <div className={cx("rui-toast", `rui-toast-${tone}`, className)}>
      <span className="rui-toast-icon" aria-hidden="true">
        {ICON[tone]}
      </span>
      <div className="rui-toast-message">{children}</div>
      {onDismiss && (
        <button
          type="button"
          className="rui-toast-dismiss"
          onClick={onDismiss}
          aria-label="Dismiss"
        >
          ×
        </button>
      )}
    </div>
  );
}

export interface ToastViewportProps {
  children: ReactNode;
  className?: string;
}

/**
 * Fixed bottom-right stack.
 *
 * `polite` rather than `assertive`: a background sync finishing should not
 * interrupt a screen reader mid-sentence. Errors are announced the same way
 * and stay on screen, which is what actually matters.
 */
export function ToastViewport({ children, className }: ToastViewportProps) {
  return (
    <div
      className={cx("rui-toast-viewport", className)}
      role="status"
      aria-live="polite"
    >
      {children}
    </div>
  );
}
