import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cx } from "../../cx";
import "./StatCard.css";

export type StatTone = "default" | "good" | "warn" | "bad";

export type StatCardProps<T extends ElementType = "div"> = {
  /** Render as another element, e.g. `as={Link}` to make the tile clickable. */
  as?: T;
  /** Big VT323 number/value. */
  value: ReactNode;
  label: ReactNode;
  /** Smaller terminal-font detail under the label. */
  detail?: ReactNode;
  /** Footer line separated by a rule, e.g. a sync timestamp. */
  footer?: ReactNode;
  /**
   * Colours the value. `bad` on a non-zero failure count is the difference
   * between a number nobody reads and one that gets acted on.
   */
  tone?: StatTone;
  /** Dimmed loading look. */
  placeholder?: boolean;
  className?: string;
} & Omit<
  ComponentPropsWithoutRef<T>,
  "as" | "value" | "label" | "children" | "className"
>;

/** Centered stat tile with a large glowing terminal value. */
export function StatCard<T extends ElementType = "div">(props: StatCardProps<T>) {
  const {
    as,
    value,
    label,
    detail,
    footer,
    tone = "default",
    placeholder,
    className,
    ...rest
  } = props;
  const Component: ElementType = as ?? "div";

  return (
    <Component
      className={cx(
        "rui-stat-card",
        tone !== "default" && `rui-stat-${tone}`,
        as && "rui-stat-card-link",
        placeholder && "rui-stat-card-placeholder",
        className,
      )}
      {...rest}
    >
      <div className="rui-stat-value">{value}</div>
      <div className="rui-stat-label">{label}</div>
      {detail && <div className="rui-stat-detail">{detail}</div>}
      {footer && <div className="rui-stat-footer">{footer}</div>}
    </Component>
  );
}
