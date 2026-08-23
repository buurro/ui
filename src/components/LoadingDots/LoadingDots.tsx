import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./LoadingDots.css";

export interface LoadingDotsProps {
  children?: ReactNode;
  className?: string;
}

/** Terminal-font loading text with animated trailing dots. */
export function LoadingDots({ children = "Loading", className }: LoadingDotsProps) {
  return (
    <div role="status" className={cx("rui-loading-dots", className)}>
      {children}
    </div>
  );
}
