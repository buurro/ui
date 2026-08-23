import type { Meta, StoryObj } from "@storybook/react-vite";
import { Skeleton } from "./Skeleton";

const meta: Meta<typeof Skeleton> = {
  title: "Components/Skeleton",
  component: Skeleton,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const CardSkeleton: Story = {
  render: () => (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        maxWidth: 400,
        padding: "1rem",
        border: "2px solid var(--color-border)",
      }}
    >
      <Skeleton width={100} height={20} />
      <Skeleton width={130} />
      <Skeleton width={90} />
      <Skeleton width="85%" />
    </div>
  ),
};

export const Dot: Story = {
  args: { width: 12, height: 12, round: true },
};
