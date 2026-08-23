import type { Meta, StoryObj } from "@storybook/react-vite";
import { DisplayHeading, TerminalText } from "./Typography";

const meta: Meta<typeof DisplayHeading> = {
  title: "Components/Typography",
  component: DisplayHeading,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Headings: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <DisplayHeading as="h1">Pixel Display</DisplayHeading>
      <h1>Default H1 - Space Mono</h1>
      <h2>Default H2</h2>
      <h3>Default H3</h3>
      <TerminalText>1.234,56 EUR/MWh</TerminalText>
    </div>
  ),
};
