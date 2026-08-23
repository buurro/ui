import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { FormField, Input } from "../Form/Form";
import { Modal, ModalActions } from "./Modal";

const meta: Meta<typeof Modal> = {
  title: "Components/Modal",
  component: Modal,
};

export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="primary" onClick={() => setOpen(true)}>
        Sign in
      </Button>
      {open && (
        <Modal title="Sign in" onClose={() => setOpen(false)}>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            <FormField label="Username">{(id) => <Input id={id} autoFocus />}</FormField>
            <FormField label="Password">{(id) => <Input id={id} type="password" />}</FormField>
          </div>
          <ModalActions>
            <Button onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="primary" onClick={() => setOpen(false)}>
              Sign in
            </Button>
          </ModalActions>
        </Modal>
      )}
    </>
  );
}

export const Default: Story = {
  render: () => <Demo />,
};
