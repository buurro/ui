import type { Meta, StoryObj } from "@storybook/react-vite";
import { StatCard } from "./StatCard";

const meta: Meta<typeof StatCard> = {
  title: "Components/StatCard",
  component: StatCard,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    value: "142",
    label: "Departures today",
    detail: "12 upcoming",
    footer: "Synced 5m ago",
  },
};

export const Placeholder: Story = {
  args: {
    value: "---",
    label: "Departures today",
    detail: "loading",
    placeholder: true,
  },
};

export const Grid: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        gap: "1rem",
      }}
    >
      <StatCard value="142" label="Departures" detail="12 upcoming" />
      <StatCard value="3.417" label="Records" detail="since 2024" />
      <StatCard value="86" label="Alerts" detail="last 30d" />
    </div>
  ),
};

export const Tones: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
      <StatCard value={12} label="Tracked" />
      <StatCard value={8} label="Complete" tone="good" detail="all good" />
      <StatCard value={3} label="Waiting" tone="warn" />
      <StatCard value={2} label="Failed" tone="bad" detail="needs attention" />
    </div>
  ),
};

export const AsLink: Story = {
  render: () => (
    <StatCard as="a" href="#failed" value={2} label="Failed" tone="bad" detail="view" />
  ),
};
