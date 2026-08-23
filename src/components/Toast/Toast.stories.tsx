import type { Meta, StoryObj } from "@storybook/react-vite";
import { Toast, ToastViewport } from "./Toast";

const meta: Meta<typeof Toast> = {
  title: "Components/Toast",
  component: Toast,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Success: Story = {
  args: { tone: "success", children: "Saved." },
};

export const Error: Story = {
  args: {
    tone: "error",
    children: "Could not reach the server at 10.0.0.4:9091.",
    onDismiss: () => {},
  },
};

export const Stack: Story = {
  render: () => (
    <div style={{ position: "relative", height: 220 }}>
      <ToastViewport>
        <Toast tone="success">Queued a sync.</Toast>
        <Toast tone="info">Two items are still waiting.</Toast>
        <Toast tone="error" onDismiss={() => {}}>
          One item failed and will be retried.
        </Toast>
      </ToastViewport>
    </div>
  ),
};
