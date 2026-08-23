import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { SegmentedControl } from "./SegmentedControl";

const meta: Meta<typeof SegmentedControl> = {
  title: "Components/SegmentedControl",
  component: SegmentedControl,
};

export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const [view, setView] = useState<"timeline" | "grid">("timeline");
  return (
    <SegmentedControl
      aria-label="View"
      options={[
        { value: "timeline", label: "Timeline" },
        { value: "grid", label: "Grid" },
      ]}
      value={view}
      onChange={setView}
    />
  );
}

export const Default: Story = {
  render: () => <Demo />,
};

function ThreeDemo() {
  const [mode, setMode] = useState<"departures" | "arrivals" | "both">("departures");
  return (
    <SegmentedControl
      aria-label="Mode"
      options={[
        { value: "departures", label: "Departures" },
        { value: "arrivals", label: "Arrivals" },
        { value: "both", label: "Both" },
      ]}
      value={mode}
      onChange={setMode}
    />
  );
}

export const ThreeSegments: Story = {
  render: () => <ThreeDemo />,
};
