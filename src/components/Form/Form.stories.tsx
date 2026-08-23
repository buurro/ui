import type { Meta, StoryObj } from "@storybook/react-vite";
import { Checkbox, FormField, Input, Select } from "./Form";

const meta: Meta<typeof Input> = {
  title: "Components/Form",
  component: Input,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const TextInput: Story = {
  args: { placeholder: "Search..." },
};

export const TerminalInput: Story = {
  args: { placeholder: "SEARCH...", terminal: true },
};

export const SelectControl: Story = {
  render: () => (
    <Select defaultValue="north">
      <option value="north">North Terminal</option>
      <option value="east">East Terminal</option>
      <option value="deep">Deep Space Dock</option>
    </Select>
  ),
};

export const WithFormField: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "1rem", alignItems: "flex-end" }}>
      <FormField label="From date">
        {(id) => <Input id={id} type="date" defaultValue="2026-01-01" />}
      </FormField>
      <FormField label="Terminal">
        {(id) => (
          <Select id={id} defaultValue="north">
            <option value="north">North Terminal</option>
            <option value="east">East Terminal</option>
          </Select>
        )}
      </FormField>
    </div>
  ),
};

export const Checkboxes: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
      <Checkbox defaultChecked hint="Only accept this exact quality.">
        Pin to 1080p
      </Checkbox>
      <Checkbox>Include batches</Checkbox>
      <Checkbox disabled hint="Not available for this source.">
        Verify checksums
      </Checkbox>
    </div>
  ),
};

export const FieldWithHint: Story = {
  render: () => (
    <FormField label="Alternate name" hint="The name a group publishes it under.">
      {(id) => <Input id={id} placeholder="夜の食堂" />}
    </FormField>
  ),
};

export const FieldWithError: Story = {
  render: () => (
    <FormField label="Alternate name" error="That name already belongs to another entry.">
      {(id) => <Input id={id} defaultValue="Nightfall Diner" />}
    </FormField>
  ),
};
