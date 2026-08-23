import type { Meta, StoryObj } from "@storybook/react-vite";
import { Badge } from "../Badge/Badge";
import { DataList } from "./DataList";

const meta: Meta<typeof DataList> = {
  title: "Components/DataList",
  component: DataList,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Rows: Story = {
  args: {
    items: [
      { label: "Name", value: <strong>Nightfall Diner</strong> },
      { label: "Also known as", value: "夜の食堂 · Yoru no Shokudou" },
      { label: "Source", value: <Badge variant="primary">Ironclad</Badge> },
      { label: "Hidden when empty", value: "—", when: false },
    ],
  },
};

export const Columns: Story = {
  args: {
    layout: "columns",
    items: [
      { label: "Episodes", value: 12 },
      { label: "In library", value: 8 },
      { label: "Missing", value: 4 },
    ],
  },
};
