import type { Meta, StoryObj } from "@storybook/react-vite";
import { ProgressBar } from "./ProgressBar";

const meta: Meta<typeof ProgressBar> = {
  title: "Components/ProgressBar",
  component: ProgressBar,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    fraction: 0.35,
    label: "Database rows",
    valueText: "3.5k / 10k",
  },
};

export const Tones: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", maxWidth: 480 }}>
      <ProgressBar fraction={0.35} label="OK" valueText="35%" />
      <ProgressBar fraction={0.78} label="Warning" valueText="78%" />
      <ProgressBar fraction={0.95} label="Danger" valueText="95%" />
    </div>
  ),
};
