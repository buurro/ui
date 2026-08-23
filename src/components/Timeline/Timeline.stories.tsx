import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../Badge/Badge";
import { Timeline, TimelineCard, TimelineGroup } from "./Timeline";

const meta: Meta<typeof Timeline> = {
  title: "Components/Timeline",
  component: Timeline,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Timeline>
      <TimelineGroup
        status="past"
        dateLabel="Monday"
        dateDetail="17/08/2026"
        count="1 event"
      >
        <TimelineCard accent="#8b5cf6">
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <span style={{ fontSize: "1.25rem" }}>🛠️</span>
            <strong style={{ flex: 1 }}>Maintenance window</strong>
            <Badge variant="info">Bay 12</Badge>
          </div>
          <div style={{ fontSize: "0.875rem", color: "var(--color-text-muted)" }}>
            🕐 08:30 - 16:30 · North Terminal
          </div>
        </TimelineCard>
      </TimelineGroup>
      <TimelineGroup
        status="today"
        badge={<Badge variant="danger" pulse>Today</Badge>}
        dateLabel="Tuesday"
        dateDetail="18/08/2026"
        count="2 events"
      >
        <TimelineCard accent="#1d4aff">
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <span style={{ fontSize: "1.25rem" }}>🛑</span>
            <strong style={{ flex: 1 }}>Full shutdown</strong>
            <Badge variant="danger">All bays</Badge>
          </div>
          <div style={{ fontSize: "0.875rem", color: "var(--color-text-muted)" }}>
            🕐 24 hours · Site-wide
          </div>
        </TimelineCard>
        <TimelineCard accent="#30a46c">
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <span style={{ fontSize: "1.25rem" }}>🐌</span>
            <strong style={{ flex: 1 }}>Reduced service</strong>
            <Badge variant="warning">East wing</Badge>
          </div>
          <div style={{ fontSize: "0.875rem", color: "var(--color-text-muted)" }}>
            🕐 09:00 - 17:00 · East Terminal
          </div>
        </TimelineCard>
      </TimelineGroup>
      <TimelineGroup
        status="tomorrow"
        badge={<Badge variant="yellow">Tomorrow</Badge>}
        dateLabel="Wednesday"
        dateDetail="19/08/2026"
        count="1 event"
        last
      >
        <TimelineCard>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
            <span style={{ fontSize: "1.25rem" }}>🔍</span>
            <strong style={{ flex: 1 }}>Dock inspection</strong>
            <Badge variant="info">Bay 4</Badge>
          </div>
          <div style={{ fontSize: "0.875rem", color: "var(--color-text-muted)" }}>
            🕐 06:00 - 14:00 · Deep Space Dock
          </div>
        </TimelineCard>
      </TimelineGroup>
    </Timeline>
  ),
};
