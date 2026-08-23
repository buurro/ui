import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./SummaryBar.css";

export type SummaryTone = "default" | "good" | "bad";

export interface SummaryItem {
  label: ReactNode;
  value: ReactNode;
  tone?: SummaryTone;
}

export interface SummaryBarProps {
  items: SummaryItem[];
  className?: string;
}

/** Horizontal strip of label/value pairs (e.g. min/avg/max price summary). */
export function SummaryBar({ items, className }: SummaryBarProps) {
  return (
    <div className={cx("rui-summary-bar", className)}>
      {items.map((item, index) => (
        <div key={index} className="rui-summary-item">
          <span className="rui-summary-label">{item.label}</span>
          <span className={cx("rui-summary-value", item.tone && item.tone !== "default" && `rui-${item.tone}`)}>
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
}
