import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button } from "../Button/Button";
import { ThemeToggle } from "../ThemeToggle/ThemeToggle";
import { TopBar } from "./TopBar";

const meta: Meta<typeof TopBar> = {
  title: "Components/TopBar",
  component: TopBar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof meta>;

function Demo() {
  const [isDark, setIsDark] = useState(false);
  return (
    <TopBar
      logo={<a href="#home">Retro</a>}
      nav={
        <>
          <a href="#board" className="active">
            Board
          </a>
          <a href="#schedule">Schedule</a>
          <a href="#alerts">Alerts</a>
          <a href="#settings">Settings</a>
        </>
      }
      actions={
        <>
          <Button variant="ghost">Login</Button>
          <ThemeToggle
            isDark={isDark}
            onToggle={() => {
              setIsDark(!isDark);
              document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
            }}
          />
        </>
      }
    />
  );
}

export const Default: Story = {
  render: () => <Demo />,
};
