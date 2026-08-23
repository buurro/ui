import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Neutral: Story = {
  args: { children: "Coming Soon" },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
      <Badge>Neutral</Badge>
      <Badge variant="primary">Primary</Badge>
      <Badge variant="danger">National</Badge>
      <Badge variant="warning">Regional</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="success">Synced</Badge>
      <Badge variant="yellow">Tomorrow</Badge>
      <Badge variant="danger" pulse>
        Today
      </Badge>
    </div>
  ),
};
