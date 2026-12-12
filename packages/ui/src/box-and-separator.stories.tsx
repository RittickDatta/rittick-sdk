import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Box, Heading, Separator, Text } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/Box and Separator",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Box
          as="section"
          aria-label="Storage summary"
          padding="sm"
          style={{ display: "grid", gap: "0.75rem" }}
        >
          <Heading as="h3" size="sm">
            Storage
          </Heading>
          <Separator />
          <Box style={{ display: "flex", gap: "0.75rem" }}>
            <Text as="span" size="sm">
              5 GB used
            </Text>
            <Separator orientation="vertical" decorative />
            <Text as="span" size="sm">
              10 GB total
            </Text>
          </Box>
        </Box>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;

type Story = StoryObj<{ colorMode: ResolvedColorMode }>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
