import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { ThemeToggle } from "./ThemeToggle";

const meta: Meta<typeof ThemeToggle> = {
  title: "Components/ThemeToggle",
  component: ThemeToggle,
};

export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const [isDark, setIsDark] = useState(false);
  return (
    <ThemeToggle
      isDark={isDark}
      onToggle={() => {
        setIsDark(!isDark);
        document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
      }}
    />
  );
}

export const Default: Story = {
  render: () => <Demo />,
};
