import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: { variant: "primary", children: "Sync Now" },
};

export const Secondary: Story = {
  args: { variant: "secondary", children: "Clear" },
};

export const Ghost: Story = {
  args: { variant: "ghost", children: "Sign out" },
};

export const Disabled: Story = {
  args: { variant: "primary", children: "Syncing...", disabled: true },
};

export const AsLink: Story = {
  render: () => (
    <Button as="a" href="#somewhere" variant="primary">
      I am a link
    </Button>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="primary" disabled>
        Disabled
      </Button>
    </div>
  ),
};

export const Danger: Story = {
  args: { variant: "danger", children: "Delete series" },
};

export const Loading: Story = {
  args: { variant: "primary", loading: true, children: "Monitor" },
};

export const Small: Story = {
  args: { variant: "secondary", size: "sm", children: "Search" },
};

export const IconOnly: Story = {
  args: { variant: "secondary", iconOnly: true, "aria-label": "Remove", children: "×" },
};
