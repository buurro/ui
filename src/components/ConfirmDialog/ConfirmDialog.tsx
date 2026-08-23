import { useState } from "react";
import type { ReactNode } from "react";
import { Button } from "../Button/Button";
import { Modal, ModalActions } from "../Modal/Modal";
import "./ConfirmDialog.css";

export interface ConfirmDialogProps {
  title: ReactNode;
  /** What is about to happen. Be specific — name the thing being acted on. */
  children: ReactNode;
  /**
   * What the action will NOT touch.
   *
   * For a destructive action this is usually the more important half: users
   * hesitate over "delete" because they cannot tell how far it reaches.
   */
  reassurance?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Red confirm button, and the confirm is never the initially focused control. */
  destructive?: boolean;
  onConfirm: () => void | Promise<unknown>;
  onCancel: () => void;
}

/**
 * A confirm step that says what it will do, in the app's own design language.
 *
 * `window.confirm` is a different visual world, unstyleable, and gives the
 * destructive answer the same weight as the safe one.
 */
export function ConfirmDialog({
  title,
  children,
  reassurance,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  destructive = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const [busy, setBusy] = useState(false);

  return (
    <Modal title={title} onClose={busy ? () => {} : onCancel}>
      <div className="rui-confirm-body">{children}</div>
      {reassurance && <p className="rui-confirm-reassurance">{reassurance}</p>}

      <ModalActions>
        <Button variant="ghost" onClick={onCancel} disabled={busy}>
          {cancelLabel}
        </Button>
        <Button
          variant={destructive ? "danger" : "primary"}
          loading={busy}
          onClick={async () => {
            setBusy(true);
            try {
              await onConfirm();
            } finally {
              setBusy(false);
            }
          }}
        >
          {confirmLabel}
        </Button>
      </ModalActions>
    </Modal>
  );
}
