import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Icon, IconButton } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

function Plus() {
  return (
    <Icon>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  );
}

const meta = {
  title: "Components/Icon and IconButton",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
          <IconButton aria-label="Add item" icon={<Plus />} />
          <IconButton aria-label="Add draft" icon={<Plus />} size="sm" variant="outline" />
          <IconButton aria-label="Add unavailable" icon={<Plus />} disabled />
          <IconButton aria-label="Adding item" icon={<Plus />} loading />
          <Icon label="Complete">
            <path d="m5 12 4 4L19 6" />
          </Icon>
        </div>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;

type Story = StoryObj<{ colorMode: ResolvedColorMode }>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
