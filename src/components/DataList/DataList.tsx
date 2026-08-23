import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./DataList.css";

export interface DataListItem {
  label: ReactNode;
  value: ReactNode;
  /** Hide the row entirely when there is nothing to show. */
  when?: boolean;
}

export interface DataListProps {
  items: DataListItem[];
  /** `rows` stacks label above value; `columns` lays them out side by side. */
  layout?: "rows" | "columns";
  className?: string;
}

/**
 * Label/value pairs as a real `<dl>`.
 *
 * Used wherever a handful of facts describe one object — a release plan, a
 * card's counters, a config summary.
 */
export function DataList({ items, layout = "rows", className }: DataListProps) {
  const visible = items.filter((item) => item.when !== false);
  if (visible.length === 0) return null;

  return (
    <dl className={cx("rui-data-list", `rui-data-list-${layout}`, className)}>
      {visible.map((item, i) => (
        <div key={i} className="rui-data-list-item">
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
