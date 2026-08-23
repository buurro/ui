import { cx } from "../../cx";
import "./LastUpdated.css";

export interface LastUpdatedProps {
  /** ISO timestamp; null renders "Never". */
  timestamp: string | null;
  /** Show "Updating..." instead of the timestamp. */
  fetching?: boolean;
  label?: string;
  className?: string;
}

function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffSecs < 10) return "just now";
  if (diffSecs < 60) return `${diffSecs}s ago`;
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-GB");
}

/** Uppercase micro-caption with a relative "x ago" timestamp. */
export function LastUpdated({ timestamp, fetching, label = "Last synced", className }: LastUpdatedProps) {
  let content: string;
  if (fetching) {
    content = "Updating...";
  } else if (!timestamp) {
    content = `${label}: Never`;
  } else {
    content = `${label}: ${formatRelativeTime(timestamp)}`;
  }
  return <p className={cx("rui-last-updated", className)}>{content}</p>;
}
