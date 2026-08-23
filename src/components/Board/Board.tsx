import type { CSSProperties, HTMLAttributes, ReactNode } from "react";
import { cx } from "../../cx";
import "./Board.css";

export interface BoardProps {
  /** CSS grid-template-columns shared by all rows, e.g. "100px 140px 1fr 100px". */
  columns: string;
  /** Header row cells; rendered with the uppercase header style. */
  header?: ReactNode;
  /**
   * Below this width every row stacks into a card and each cell shows its
   * own `label`. Set to `false` for a board narrow enough to keep its grid.
   */
  stackBelow?: number | false;
  /** Accessible name for the table. */
  "aria-label"?: string;
  children: ReactNode;
  className?: string;
}

/**
 * Retro departures-board table.
 *
 * A grid rather than a `<table>` so a cell can hold a progress bar or a
 * two-line release name, with ARIA table roles supplying the semantics a real
 * table would have given for free.
 */
export function Board({
  columns,
  header,
  stackBelow = 720,
  "aria-label": ariaLabel,
  children,
  className,
}: BoardProps) {
  return (
    <div
      role="table"
      aria-label={ariaLabel}
      className={cx("rui-board", stackBelow !== false && "rui-board-stacks", className)}
      style={
        {
          "--rui-board-columns": columns,
          "--rui-board-stack-below": stackBelow === false ? "0px" : `${stackBelow}px`,
        } as CSSProperties
      }
    >
      {header && (
        <div role="row" className="rui-board-row rui-board-header-row">
          {header}
        </div>
      )}
      {children}
    </div>
  );
}

export interface BoardRowProps extends HTMLAttributes<HTMLDivElement> {
  /** Dimmed row (e.g. cancelled, superseded). */
  dimmed?: boolean;
  children: ReactNode;
}

export function BoardRow({ dimmed, children, className, ...rest }: BoardRowProps) {
  return (
    <div
      role="row"
      className={cx("rui-board-row", dimmed && "rui-dimmed", className)}
      {...rest}
    >
      {children}
    </div>
  );
}

export type BoardCellTone = "good" | "warn" | "bad" | "muted";

export interface BoardCellProps extends HTMLAttributes<HTMLDivElement> {
  /** VT323 terminal font. */
  terminal?: boolean;
  size?: "sm" | "md" | "lg";
  tone?: BoardCellTone;
  align?: "start" | "center" | "end";
  /** Header cell. Set automatically for cells inside `Board`'s `header`. */
  header?: boolean;
  /**
   * Column name, shown next to the value once rows stack on narrow screens.
   * Without it a stacked row is a column of unlabelled values.
   */
  label?: string;
  /** Let long content wrap instead of ellipsing on one line. */
  wrap?: boolean;
  children?: ReactNode;
}

export function BoardCell({
  terminal,
  size = "md",
  tone,
  align,
  header,
  label,
  wrap,
  children,
  className,
  ...rest
}: BoardCellProps) {
  return (
    <div
      role={header ? "columnheader" : "cell"}
      data-label={label}
      className={cx(
        "rui-board-cell",
        terminal && "rui-terminal",
        terminal && `rui-size-${size}`,
        tone && `rui-tone-${tone}`,
        align && align !== "start" && `rui-align-${align}`,
        wrap && "rui-board-cell-wrap",
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
