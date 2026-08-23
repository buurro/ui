import type { Meta, StoryObj } from "@storybook/react-vite";
import { Legend } from "./Legend";

const meta: Meta<typeof Legend> = {
  title: "Components/Legend",
  component: Legend,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Magnitude",
    items: [
      { color: "#30a46c", label: "M < 3" },
      { color: "#f7a501", label: "M 3-4" },
      { color: "#f54e00", label: "M 4-5" },
      { color: "#ef4444", label: "M 5+" },
    ],
  },
};
