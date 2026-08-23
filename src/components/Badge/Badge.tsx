import type { HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";
import "./Badge.css";

export type BadgeVariant =
  | "neutral"
  | "primary"
  | "danger"
  | "warning"
  | "info"
  | "success"
  | "yellow";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  /** Slow opacity pulse, for "live" or attention states. */
  pulse?: boolean;
  children: ReactNode;
}

/** Matte tactile badge/tag. */
export function Badge({ variant = "neutral", pulse, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cx(
        "rui-badge",
        variant !== "neutral" && `rui-badge-${variant}`,
        pulse && "rui-badge-pulse",
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
