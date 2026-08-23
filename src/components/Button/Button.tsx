import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cx } from "../../cx";
import "./Button.css";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md";

export type ButtonProps<T extends ElementType = "button"> = {
  /** Render as a different element/component, e.g. `as="a"` or `as={Link}`. */
  as?: T;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * Show a spinner and block interaction while an action is in flight.
   *
   * The label stays laid out (only hidden) so the button keeps its width and
   * the row does not reflow under the pointer mid-click.
   */
  loading?: boolean;
  /** Square button for a single glyph; supply an accessible name yourself. */
  iconOnly?: boolean;
  children: ReactNode;
  className?: string;
} & Omit<
  ComponentPropsWithoutRef<T>,
  "as" | "variant" | "size" | "children" | "className"
>;

/**
 * Tactile 3D arcade-style button. Polymorphic: pass `as={Link}` (or any
 * component/tag) to render a link that looks like a button.
 */
export function Button<T extends ElementType = "button">(props: ButtonProps<T>) {
  const {
    as,
    variant = "secondary",
    size = "md",
    loading = false,
    iconOnly = false,
    children,
    className,
    disabled,
    ...rest
  } = props;
  const Component: ElementType = as ?? "button";

  return (
    <Component
      className={cx(
        "rui-btn",
        `rui-btn-${variant}`,
        size !== "md" && `rui-btn-${size}`,
        iconOnly && "rui-btn-icon",
        loading && "rui-btn-loading",
        className,
      )}
      // A non-button element has no `disabled` attribute, so aria-disabled is
      // what actually communicates the state there.
      disabled={Component === "button" ? disabled || loading : undefined}
      aria-disabled={disabled || loading || undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      <span className="rui-btn-content">{children}</span>
      {loading && <span className="rui-btn-spinner" aria-hidden="true" />}
    </Component>
  );
}
