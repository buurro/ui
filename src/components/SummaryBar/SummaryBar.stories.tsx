import type { Meta, StoryObj } from "@storybook/react-vite";
import { SummaryBar } from "./SummaryBar";

const meta: Meta<typeof SummaryBar> = {
  title: "Components/SummaryBar",
  component: SummaryBar,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    items: [
      { label: "Average", value: "112.4" },
      { label: "Min", value: "89.1", tone: "good" },
      { label: "Max", value: "156.8", tone: "bad" },
      { label: "Unit", value: "EUR/MWh" },
    ],
  },
};
