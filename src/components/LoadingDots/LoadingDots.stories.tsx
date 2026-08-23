import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoadingDots } from "./LoadingDots";

const meta: Meta<typeof LoadingDots> = {
  title: "Components/LoadingDots",
  component: LoadingDots,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { children: "Loading records" },
};
