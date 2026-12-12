import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Box, Heading, Separator, Text } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  as: "section" | "div";
  padding: "none" | "sm" | "md" | "lg";
  orientation: "horizontal" | "vertical";
  decorative: boolean;
}

const meta = {
  title: "Components/Box and Separator",
  args: { as: "section", padding: "sm", orientation: "vertical", decorative: true },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    as: { control: "radio", options: ["section", "div"] },
    padding: { control: "radio", options: ["none", "sm", "md", "lg"] },
    orientation: { control: "radio", options: ["horizontal", "vertical"] },
    decorative: { control: "boolean" },
  },
  parameters: {
    controls: { include: ["colorMode", "as", "padding", "orientation", "decorative"] },
  },
  render: ({ colorMode, as, padding, orientation, decorative }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Box
          as={as}
          role="region"
          aria-label="Storage summary"
          padding={padding}
          style={{ display: "grid", gap: "0.75rem" }}
        >
          <Heading as="h3" size="sm">
            Storage
          </Heading>
          <Separator />
          <Box
            style={{
              display: "flex",
              gap: "0.75rem",
              flexDirection: orientation === "vertical" ? "row" : "column",
            }}
          >
            <Text as="span" size="sm">
              5 GB used
            </Text>
            <Separator orientation={orientation} decorative={decorative} />
            <Text as="span" size="sm">
              10 GB total
            </Text>
          </Box>
        </Box>
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
