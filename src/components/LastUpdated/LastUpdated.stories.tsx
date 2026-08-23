import type { Meta, StoryObj } from "@storybook/react-vite";
import { LastUpdated } from "./LastUpdated";

const meta: Meta<typeof LastUpdated> = {
  title: "Components/LastUpdated",
  component: LastUpdated,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const MinutesAgo: Story = {
  args: { timestamp: new Date(Date.now() - 5 * 60_000).toISOString() },
};

export const Fetching: Story = {
  args: { timestamp: null, fetching: true },
};

export const Never: Story = {
  args: { timestamp: null },
};
