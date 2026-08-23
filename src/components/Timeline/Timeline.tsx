import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";
import "./Timeline.css";

export type TimelineStatus = "past" | "today" | "tomorrow" | "upcoming";

export interface TimelineProps {
  children: ReactNode;
  className?: string;
}

/** Vertical timeline: date column, dot/connector line, event cards. */
export function Timeline({ children, className }: TimelineProps) {
  return <div className={cx("rui-timeline", className)}>{children}</div>;
}

export interface TimelineGroupProps {
  /** Primary date line, e.g. weekday name. */
  dateLabel: ReactNode;
  /** Secondary date line, e.g. full date. */
  dateDetail?: ReactNode;
  /** Optional badge above the date (Today / Tomorrow / ...). */
  badge?: ReactNode;
  /** Optional count line under the date, e.g. "2 events". */
  count?: ReactNode;
  status?: TimelineStatus;
  /** Hide the connector below the dot (for the last group). */
  last?: boolean;
  children: ReactNode;
  className?: string;
}

/** One date bucket on the timeline. */
export function TimelineGroup({
  dateLabel,
  dateDetail,
  badge,
  count,
  status = "upcoming",
  last,
  children,
  className,
}: TimelineGroupProps) {
  return (
    <div className={cx("rui-timeline-group", status !== "upcoming" && `rui-${status}`, className)}>
      <div className="rui-timeline-date">
        {badge && <div className="rui-timeline-date-marker">{badge}</div>}
        <div className="rui-timeline-date-content">
          <span className="rui-timeline-date-day">{dateLabel}</span>
          {dateDetail && <span className="rui-timeline-date-full">{dateDetail}</span>}
        </div>
        {count && <span className="rui-timeline-count">{count}</span>}
      </div>
      <div className="rui-timeline-line">
        <div className="rui-timeline-dot" />
        {!last && <div className="rui-timeline-connector" />}
      </div>
      <div className="rui-timeline-events">{children}</div>
    </div>
  );
}

export interface TimelineCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Color of the accent bar on the card's left edge. */
  accent?: string;
  children: ReactNode;
}

/** Event card with a colored accent bar, for use inside a TimelineGroup. */
export function TimelineCard({ accent, children, className, style, ...rest }: TimelineCardProps) {
  const mergedStyle: CSSProperties = accent
    ? ({ ...style, "--rui-accent-color": accent } as CSSProperties)
    : (style ?? {});
  return (
    <div className={cx("rui-timeline-card", className)} style={mergedStyle} {...rest}>
      <div className="rui-timeline-card-accent" />
      <div className="rui-timeline-card-content">{children}</div>
    </div>
  );
}
