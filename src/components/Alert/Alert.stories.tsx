import type { Meta, StoryObj } from "@storybook/react-vite";
import { Alert } from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Components/Alert",
  component: Alert,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Error: Story = {
  args: { variant: "error", children: "Could not reach the server: network unreachable" },
};

export const Info: Story = {
  args: { variant: "info", children: "Some readings are not available yet" },
};

export const Success: Story = {
  args: { variant: "success", children: "Synced 14 new records" },
};
export const Warning: Story = {
  args: {
    variant: "warning",
    title: "Two filesystems",
    children:
      "Source and destination are on different volumes, so files are copied rather than linked. That doubles disk use.",
  },
};

export const Dismissible: Story = {
  args: {
    variant: "info",
    children: "Background refresh paused while the tab is hidden.",
    onDismiss: () => {},
  },
};
