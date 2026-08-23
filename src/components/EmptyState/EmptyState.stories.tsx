import type { Meta, StoryObj } from "@storybook/react-vite";
import { EmptyState } from "./EmptyState";

const meta: Meta<typeof EmptyState> = {
  title: "Components/EmptyState",
  component: EmptyState,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    icon: "🎉",
    children: "Nothing scheduled - enjoy the calm!",
  },
};
export const WithTitleAndAction: Story = {
  args: {
    icon: "📡",
    title: "Nothing tracked yet",
    children:
      "Pick a result from a search and the details are filled in for you — no typing names by hand.",
    action: (
      <a className="rui-btn rui-btn-primary" href="#search">
        <span className="rui-btn-content">Start a search</span>
      </a>
    ),
  },
};

export const Compact: Story = {
  args: { compact: true, icon: "💤", children: "Nothing matches this filter." },
};
