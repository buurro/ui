import type { CSSProperties } from "react";
import { cx } from "../../cx";
import "./Skeleton.css";

export interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  /** Round (for dots/avatars). */
  round?: boolean;
  className?: string;
}

/** Flat rectangular loading skeleton bar. */
export function Skeleton({ width = "100%", height = 14, round, className }: SkeletonProps) {
  const style: CSSProperties = { width, height };
  return <span className={cx("rui-skeleton", round && "rui-skeleton-round", className)} style={style} />;
}
