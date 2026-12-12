import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Heading, Text } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/Typography",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <div style={{ display: "grid", gap: "0.5rem" }}>
          <Heading as="h3" size="lg">
            Account settings
          </Heading>
          <Text>Manage your profile and preferences.</Text>
          <Text as="span" size="sm" tone="muted">
            Changes take effect immediately.
          </Text>
        </div>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;

type Story = StoryObj<{ colorMode: ResolvedColorMode }>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
