import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { useId } from "react";
import { cx } from "../../cx";
import "./Form.css";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  /** Large VT323 terminal font, as used for search inputs. */
  terminal?: boolean;
}

/** Recessed inset text input. Base styling comes from the global base.css. */
export function Input({ terminal, className, ...rest }: InputProps) {
  return <input className={cx("rui-input", terminal && "rui-input-terminal", className)} {...rest} />;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  children: ReactNode;
}

/** Chunky bordered select, used for filters and pickers. */
export function Select({ className, children, ...rest }: SelectProps) {
  return (
    <select className={cx("rui-select", className)} {...rest}>
      {children}
    </select>
  );
}

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  /** The clickable label. The whole row toggles, not just the box. */
  children: ReactNode;
  /** Muted explanation under the label. */
  hint?: ReactNode;
}

/** Checkbox with its label, sized to be comfortably clickable. */
export function Checkbox({ children, hint, className, ...rest }: CheckboxProps) {
  return (
    <label className={cx("rui-checkbox", rest.disabled && "rui-checkbox-disabled", className)}>
      <input type="checkbox" {...rest} />
      <span className="rui-checkbox-text">
        <span>{children}</span>
        {hint && <span className="rui-checkbox-hint">{hint}</span>}
      </span>
    </label>
  );
}

export interface FormFieldProps {
  label: ReactNode;
  /** id of the wrapped control; auto-generated label htmlFor if the child is passed via render prop. */
  htmlFor?: string;
  /** Muted help text under the control. */
  hint?: ReactNode;
  /** Validation message. Replaces the hint and marks the field invalid. */
  error?: ReactNode;
  children: ReactNode | ((id: string) => ReactNode);
  className?: string;
}

/** Uppercase micro-label above a control, with optional hint or error. */
export function FormField({
  label,
  htmlFor,
  hint,
  error,
  children,
  className,
}: FormFieldProps) {
  const autoId = useId();
  const id = htmlFor ?? autoId;
  const describedBy = error || hint ? `${id}-desc` : undefined;

  return (
    <div className={cx("rui-form-field", className)}>
      <label className="rui-form-label" htmlFor={typeof children === "function" ? id : htmlFor}>
        {label}
      </label>
      {typeof children === "function" ? children(id) : children}
      {(error || hint) && (
        <p
          id={describedBy}
          className={cx("rui-form-hint", error ? "rui-form-error" : undefined)}
          // Errors appear after the fact, so they have to announce themselves.
          role={error ? "alert" : undefined}
        >
          {error ?? hint}
        </p>
      )}
    </div>
  );
}
