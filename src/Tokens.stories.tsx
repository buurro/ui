import type { Meta, StoryObj } from "@storybook/react-vite";

const COLORS = [
  "--color-bg",
  "--color-bg-secondary",
  "--color-text",
  "--color-text-muted",
  "--color-border",
  "--color-border-bold",
  "--color-primary",
  "--color-primary-hover",
  "--color-primary-dark",
  "--color-primary-light",
  "--color-primary-fill",
  "--color-on-primary",
  "--color-link",
  "--color-danger-fill",
  "--color-success-text",
  "--color-warning-text",
  "--color-danger-text",
  "--color-info-text",
  "--color-accent-blue",
  "--color-accent-yellow",
  "--color-accent-green",
  "--color-accent-purple",
  "--color-danger",
];

function Swatch({ token }: { token: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
      <div
        style={{
          width: 48,
          height: 48,
          background: `var(${token})`,
          border: "2px solid var(--color-border-bold)",
          flexShrink: 0,
        }}
      />
      <code style={{ fontSize: "0.75rem" }}>{token}</code>
    </div>
  );
}

function TokensOverview() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
      <section>
        <h2 style={{ marginBottom: "1rem" }}>Colors</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "0.75rem",
          }}
        >
          {COLORS.map((token) => (
            <Swatch key={token} token={token} />
          ))}
        </div>
      </section>
      <section>
        <h2 style={{ marginBottom: "1rem" }}>Typography</h2>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "1.25rem" }}>
          Press Start 2P - display
        </p>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "1rem" }}>
          Space Mono - body & UI (regular and <strong>bold</strong>)
        </p>
        <p style={{ fontFamily: "var(--font-terminal)", fontSize: "1.75rem", margin: 0 }}>
          VT323 - terminal, large numbers and data displays
        </p>
      </section>
      <section>
        <h2 style={{ marginBottom: "1rem" }}>Shadows</h2>
        <div style={{ display: "flex", gap: "1.5rem", flexWrap: "wrap" }}>
          {["--shadow-sm", "--shadow-md", "--shadow-lg", "--shadow-pressed"].map((token) => (
            <div
              key={token}
              style={{
                width: 140,
                height: 80,
                background: "var(--color-bg-secondary)",
                border: "2px solid var(--color-border-bold)",
                boxShadow: `var(${token})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.6875rem",
              }}
            >
              <code>{token}</code>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

const meta: Meta<typeof TokensOverview> = {
  title: "Design Tokens",
  component: TokensOverview,
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Overview: Story = {};
