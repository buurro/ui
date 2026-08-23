import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../Badge/Badge";
import { Card, CardGrid } from "./Card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    padding: "lg",
    children: (
      <>
        <h3 style={{ marginBottom: "0.5rem" }}>Scheduled Events</h3>
        <p style={{ margin: 0, color: "var(--color-text-muted)" }}>
          Everything coming up, pulled from the operations feed.
        </p>
      </>
    ),
  },
};

export const Interactive: Story = {
  args: {
    interactive: true,
    padding: "lg",
    children: <>Hover me - I lift and get an orange border.</>,
  },
};

export const Dashed: Story = {
  args: {
    dashed: true,
    padding: "lg",
    children: <>Coming soon...</>,
  },
};

export const Grid: Story = {
  render: () => (
    <CardGrid minWidth={220}>
      {["Board", "Schedule", "Alerts", "Readings"].map((title) => (
        <Card key={title} interactive padding="lg">
          <span style={{ fontSize: "2rem", display: "block", marginBottom: "0.5rem" }}>📡</span>
          <h3>{title}</h3>
        </Card>
      ))}
      <Card dashed padding="lg" style={{ position: "relative" }}>
        <Badge style={{ position: "absolute", top: "1rem", right: "1rem" }}>Soon</Badge>
        <span style={{ fontSize: "2rem", display: "block", marginBottom: "0.5rem" }}>🌦️</span>
        <h3>Weather</h3>
      </Card>
    </CardGrid>
  ),
};
