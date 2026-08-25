import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  IconActivity,
  IconGrid,
  IconLibrary,
  IconMoon,
  IconSearch,
  IconSettings,
  IconSun,
  IconTv,
} from "../../icons";
import { PageHeader } from "../PageHeader/PageHeader";
import { StatCard } from "../StatCard/StatCard";
import { TabBar, TabBarItem } from "../TabBar/TabBar";
import {
  AppShell,
  Sidebar,
  SidebarBadge,
  SidebarDivider,
  SidebarItem,
  SidebarStatus,
} from "./Sidebar";

const meta: Meta<typeof Sidebar> = {
  title: "Components/Sidebar",
  component: Sidebar,
  parameters: { layout: "fullscreen" },
};

export default meta;
type Story = StoryObj<typeof meta>;

const PAGES = [
  { href: "#dashboard", label: "Dashboard", icon: <IconGrid /> },
  { href: "#series", label: "Series", icon: <IconTv /> },
  { href: "#library", label: "Library", icon: <IconLibrary /> },
  { href: "#activity", label: "Activity", icon: <IconActivity /> },
  { href: "#search", label: "Search", icon: <IconSearch /> },
];

function Demo({ initialCollapsed = false, badges = true }) {
  const [collapsed, setCollapsed] = useState(initialCollapsed);
  const [current, setCurrent] = useState("Dashboard");
  const [isDark, setIsDark] = useState(false);

  const item = (page: (typeof PAGES)[number]) => {
    const isActivity = page.label === "Activity";
    return (
      <SidebarItem
        key={page.label}
        href={page.href}
        icon={page.icon}
        label={page.label}
        aria-current={current === page.label ? "page" : undefined}
        onClick={(e: React.MouseEvent) => {
          e.preventDefault();
          setCurrent(page.label);
        }}
        badge={
          badges && isActivity ? (
            <>
              <SidebarBadge>2</SidebarBadge>
              <SidebarBadge tone="danger">1</SidebarBadge>
            </>
          ) : undefined
        }
        attention={badges && isActivity ? "danger" : undefined}
        detail={badges && isActivity ? "2 downloading, 1 failed" : undefined}
      />
    );
  };

  const settings = (
    <SidebarItem
      href="#settings"
      icon={<IconSettings />}
      label="Settings"
      aria-current={current === "Settings" ? "page" : undefined}
      onClick={(e: React.MouseEvent) => {
        e.preventDefault();
        setCurrent("Settings");
      }}
      badge={badges ? <SidebarBadge tone="warning">!</SidebarBadge> : undefined}
      attention={badges ? "warning" : undefined}
      detail={badges ? "a path is unusable" : undefined}
    />
  );

  return (
    <AppShell
      sidebar={
        <Sidebar
          logo={<a href="#home">Serie</a>}
          collapsed={collapsed}
          onToggle={() => setCollapsed((c) => !c)}
          nav={
            <>
              {item(PAGES[0])}
              <SidebarDivider />
              {PAGES.slice(1).map(item)}
            </>
          }
          footer={
            <>
              {settings}
              <SidebarItem
                as="button"
                icon={isDark ? <IconSun /> : <IconMoon />}
                label={isDark ? "Light theme" : "Dark theme"}
                onClick={() => {
                  setIsDark(!isDark);
                  document.documentElement.setAttribute("data-theme", isDark ? "light" : "dark");
                }}
              />
              <SidebarStatus title="API reachable · worker ran 14s ago">
                api ok · worker 14s ago
              </SidebarStatus>
            </>
          }
          mobileActions={settings}
        />
      }
      tabBar={
        <TabBar>
          {PAGES.map((page) => (
            <TabBarItem
              key={page.label}
              href={page.href}
              icon={page.icon}
              label={page.label === "Dashboard" ? "Home" : page.label}
              aria-current={current === page.label ? "page" : undefined}
              attention={badges && page.label === "Activity" ? "danger" : undefined}
              onClick={(e: React.MouseEvent) => {
                e.preventDefault();
                setCurrent(page.label);
              }}
            />
          ))}
        </TabBar>
      }
    >
      <div style={{ padding: "2rem 1.5rem", display: "grid", gap: "1.5rem" }}>
        <PageHeader title={current} description="Resize the window below 720px for the tab bar." />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))", gap: "0.75rem" }}>
          <StatCard value={12} label="Series" />
          <StatCard value={2} label="Downloading" />
          <StatCard value={318} label="In library" />
          <StatCard value={1} label="Failed" tone="bad" />
        </div>
      </div>
    </AppShell>
  );
}

export const Default: Story = {
  render: () => <Demo />,
};

export const Rail: Story = {
  render: () => <Demo initialCollapsed />,
};

export const NoBadges: Story = {
  render: () => <Demo badges={false} />,
};
