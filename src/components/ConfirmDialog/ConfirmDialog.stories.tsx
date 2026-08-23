import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { ConfirmDialog } from "./ConfirmDialog";

const meta: Meta<typeof ConfirmDialog> = {
  title: "Components/ConfirmDialog",
  component: ConfirmDialog,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Destructive: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button variant="danger" onClick={() => setOpen(true)}>
          Delete
        </Button>
        {open && (
          <ConfirmDialog
            destructive
            title="Delete this record?"
            confirmLabel="Delete"
            reassurance="Files on disk are left untouched."
            onCancel={() => setOpen(false)}
            onConfirm={() => setOpen(false)}
          >
            <p>
              Everything tracked about it is removed, along with its history.
            </p>
          </ConfirmDialog>
        )}
      </>
    );
  },
};

export const Neutral: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    return (
      <>
        <Button onClick={() => setOpen(true)}>Reset</Button>
        {open && (
          <ConfirmDialog
            title="Start over?"
            confirmLabel="Reset"
            onCancel={() => setOpen(false)}
            onConfirm={() => setOpen(false)}
          >
            <p>Unsaved edits are discarded.</p>
          </ConfirmDialog>
        )}
      </>
    );
  },
};
