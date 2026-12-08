import type { Meta, StoryObj } from "@storybook/react-vite";
import { LoadingPlaceholder } from "./LoadingPlaceholder";

const meta: Meta<typeof LoadingPlaceholder> = {
  title: "Components/LoadingPlaceholder",
  component: LoadingPlaceholder,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const ChartSized: Story = {
  args: {},
};

export const BarSized: Story = {
  args: { height: 52 },
};

export const CustomMessages: Story = {
  args: { height: 200, messages: ["DIALING MODEM", "PRESS PLAY ON TAPE"] },
};

export const Immediate: Story = {
  args: { delay: 0 },
};
