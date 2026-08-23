import { useCallback, useEffect, useId, useRef } from "react";
import type { ReactNode } from "react";
import { cx } from "../../cx";
import "./Modal.css";

export type ModalSize = "sm" | "md" | "lg";

export interface ModalProps {
  title?: ReactNode;
  /** Called on overlay click, Escape, or the close button. */
  onClose: () => void;
  size?: ModalSize;
  /** Hide the corner close button (e.g. a dialog that must be answered). */
  hideCloseButton?: boolean;
  children: ReactNode;
  className?: string;
}

/** Every element that can hold focus inside the dialog, in DOM order. */
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), ' +
  'textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Centered modal over a dimmed overlay.
 *
 * Focus moves into the dialog on open, is trapped inside it while open, and
 * returns to whatever opened it on close — without that, Tab walks straight
 * out into the page behind the overlay and the dialog becomes a keyboard trap
 * in the other direction: unreachable and unclosable.
 */
export function Modal({
  title,
  onClose,
  size = "sm",
  hideCloseButton = false,
  children,
  className,
}: ModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  // Which element the overlay press started on. Closing on click alone means
  // a text selection that starts inside the dialog and releases on the
  // overlay throws away whatever the user typed.
  const pressedOverlay = useRef(false);

  const close = useCallback(() => onClose(), [onClose]);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;

    // Prefer the first control; fall back to the dialog itself so a
    // content-only modal still takes focus off the page behind it.
    const first = dialog?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? dialog)?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        close();
        return;
      }
      if (event.key !== "Tab" || !dialog) return;

      const items = [...dialog.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
        (el) => el.offsetParent !== null,
      );
      if (items.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;

      if (event.shiftKey && (active === first || active === dialog)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown, true);

    // The page behind must not scroll under the overlay.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown, true);
      document.body.style.overflow = previousOverflow;
      opener?.focus?.();
    };
  }, [close]);

  return (
    <div
      className="rui-modal-overlay"
      onMouseDown={(event) => {
        pressedOverlay.current = event.target === event.currentTarget;
      }}
      onMouseUp={(event) => {
        if (pressedOverlay.current && event.target === event.currentTarget) close();
        pressedOverlay.current = false;
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={cx("rui-modal", `rui-modal-${size}`, className)}
      >
        {title && (
          <h2 className="rui-modal-title" id={titleId}>
            {title}
          </h2>
        )}
        {!hideCloseButton && (
          <button
            type="button"
            className="rui-modal-close"
            onClick={close}
            aria-label="Close"
          >
            ×
          </button>
        )}
        <div className="rui-modal-body">{children}</div>
      </div>
    </div>
  );
}

export interface ModalActionsProps {
  children: ReactNode;
  className?: string;
}

/** Right-aligned action row at the bottom of a modal. */
export function ModalActions({ children, className }: ModalActionsProps) {
  return <div className={cx("rui-modal-actions", className)}>{children}</div>;
}
