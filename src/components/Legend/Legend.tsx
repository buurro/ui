import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./Legend.css";

export interface LegendItem {
  color: string;
  label: ReactNode;
}

export interface LegendProps {
  title?: ReactNode;
  items: LegendItem[];
  className?: string;
}

/** Color key: bordered strip of colored dots with labels. */
export function Legend({ title, items, className }: LegendProps) {
  return (
    <div className={cx("rui-legend", className)}>
      {title && <span className="rui-legend-title">{title}</span>}
      {items.map((item, index) => (
        <span key={index} className="rui-legend-item">
          <span className="rui-legend-dot" style={{ background: item.color }} />
          {item.label}
        </span>
      ))}
    </div>
  );
}
