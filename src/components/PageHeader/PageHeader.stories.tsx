import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { LastUpdated } from "../LastUpdated/LastUpdated";
import { PageHeader } from "./PageHeader";

const meta: Meta<typeof PageHeader> = {
  title: "Components/PageHeader",
  component: PageHeader,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Departures",
    description: "Everything leaving in the next six hours",
  },
};

export const WithActions: Story = {
  args: {
    title: "Scheduled Events",
    description: "Pulled from the operations feed",
    actions: (
      <>
        <LastUpdated timestamp={new Date(Date.now() - 5 * 60_000).toISOString()} />
        <Button variant="primary">Sync</Button>
      </>
    ),
  },
};
