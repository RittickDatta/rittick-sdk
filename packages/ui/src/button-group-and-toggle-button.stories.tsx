import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { ButtonGroup, ToggleButton } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/ButtonGroup and ToggleButton",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <div style={{ display: "grid", gap: "0.75rem", justifyItems: "start" }}>
          <ButtonGroup aria-label="Inbox filters">
            <ToggleButton defaultPressed>Unread</ToggleButton>
            <ToggleButton variant="outline">Starred</ToggleButton>
          </ButtonGroup>
          <ButtonGroup aria-label="Notifications" orientation="vertical">
            <ToggleButton size="sm">Mentions</ToggleButton>
            <ToggleButton size="sm" defaultPressed disabled>
              All updates
            </ToggleButton>
          </ButtonGroup>
        </div>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;

type Story = StoryObj<{ colorMode: ResolvedColorMode }>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
