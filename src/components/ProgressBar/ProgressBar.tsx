import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./ProgressBar.css";

export type ProgressTone = "ok" | "warning" | "danger";

export type ProgressSemantics = "quota" | "progress";

export interface ProgressBarProps {
  /** 0..1 fraction of the bar to fill. */
  fraction: number;
  /**
   * What a full bar means.
   *
   * `quota` (the default) treats full as bad and colours at 70%/90% — right
   * for disk usage or a rate limit. `progress` treats full as the goal and
   * stays neutral, because a download at 95% is not a warning.
   */
  semantics?: ProgressSemantics;
  /** Explicit tone, overriding whatever `semantics` would pick. */
  tone?: ProgressTone;
  /** Uppercase label above the bar. */
  label?: ReactNode;
  /** Terminal-font value shown right of the label, e.g. "3 / 10". */
  valueText?: ReactNode;
  className?: string;
}

function defaultTone(fraction: number): ProgressTone {
  if (fraction >= 0.9) return "danger";
  if (fraction >= 0.7) return "warning";
  return "ok";
}

/** Chunky bordered progress/quota bar with ok/warning/danger tones. */
export function ProgressBar({
  fraction,
  semantics = "quota",
  tone,
  label,
  valueText,
  className,
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(1, fraction));
  const resolvedTone =
    tone ?? (semantics === "quota" ? defaultTone(clamped) : "ok");
  const percent = Math.round(clamped * 100);

  return (
    <div className={cx("rui-progress", className)}>
      {(label || valueText) && (
        <div className="rui-progress-header">
          {label && <span className="rui-progress-label">{label}</span>}
          {valueText && <span className="rui-progress-value">{valueText}</span>}
        </div>
      )}
      <div
        className="rui-progress-bar"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuetext={typeof valueText === "string" ? valueText : `${percent}%`}
      >
        <div
          className={cx("rui-progress-fill", resolvedTone !== "ok" && `rui-${resolvedTone}`)}
          style={{ width: `${clamped * 100}%` }}
        />
      </div>
    </div>
  );
}
