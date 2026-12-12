import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { ButtonGroup, ToggleButton } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  orientation: "horizontal" | "vertical";
  defaultPressed: boolean;
  disabled: boolean;
  loading: boolean;
}

const meta = {
  title: "Components/ButtonGroup and ToggleButton",
  args: { orientation: "horizontal", defaultPressed: true, disabled: false, loading: false },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    orientation: { control: "radio", options: ["horizontal", "vertical"] },
    defaultPressed: { control: "boolean" },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
  },
  parameters: {
    controls: { include: ["colorMode", "orientation", "defaultPressed", "disabled", "loading"] },
  },
  render: ({ colorMode, orientation, defaultPressed, disabled, loading }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <div style={{ display: "grid", gap: "0.75rem", justifyItems: "start" }}>
          <ButtonGroup aria-label="Inbox filters" orientation={orientation}>
            <ToggleButton
              key={String(defaultPressed)}
              defaultPressed={defaultPressed}
              disabled={disabled}
              loading={loading}
            >
              Unread
            </ToggleButton>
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
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
