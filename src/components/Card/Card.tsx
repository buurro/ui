import type { ComponentPropsWithoutRef, CSSProperties, ElementType, ReactNode } from "react";
import { cx } from "../../cx";
import "./Card.css";

export type CardProps<T extends ElementType = "div"> = {
  /** Render as a different element/component, e.g. `as="a"` or `as={Link}` for clickable cards. */
  as?: T;
  /** Hover lift + orange border highlight; use for clickable cards. */
  interactive?: boolean;
  /** Dashed border, dimmed - "coming soon" / disabled look. */
  dashed?: boolean;
  padding?: "none" | "md" | "lg";
  children?: ReactNode;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

/** Matte tactile card with subtle paper texture. */
export function Card<T extends ElementType = "div">(props: CardProps<T>) {
  const { as, interactive, dashed, padding = "md", children, className, ...rest } = props;
  const Component: ElementType = as ?? "div";

  return (
    <Component
      className={cx(
        "rui-card",
        interactive && "rui-card-interactive",
        dashed && "rui-card-dashed",
        padding !== "none" && `rui-card-pad-${padding}`,
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
}

export interface CardGridProps {
  /** Minimum card width before wrapping, in px. */
  minWidth?: number;
  gap?: string;
  children: ReactNode;
  className?: string;
}

/** Responsive auto-fill grid for cards. */
export function CardGrid({ minWidth = 280, gap = "1.25rem", children, className }: CardGridProps) {
  const style: CSSProperties = {
    gridTemplateColumns: `repeat(auto-fill, minmax(${minWidth}px, 1fr))`,
    gap,
  };
  return (
    <div className={cx("rui-card-grid", className)} style={style}>
      {children}
    </div>
  );
}
