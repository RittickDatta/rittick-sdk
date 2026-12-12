import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Button, Container, Flex, Heading, Spacer, Text } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  gutters: boolean;
  spacerSize: number;
}

const meta = {
  title: "Components/Container and Spacer",
  args: { gutters: true, spacerSize: 12 },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    gutters: { control: "boolean" },
    spacerSize: { control: { type: "range", min: 0, max: 48, step: 4 } },
  },
  parameters: { controls: { include: ["colorMode", "gutters", "spacerSize"] } },
  render: ({ colorMode, gutters, spacerSize }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Container as="section" aria-label="Subscription details" maxWidth="sm" gutters={gutters}>
          <Heading as="h3" size="sm">
            Subscription
          </Heading>
          <Spacer size={spacerSize} />
          <Flex align="center" gap="sm" wrap>
            <Text as="span" size="sm">
              Pro plan
            </Text>
            <Spacer />
            <Button size="sm" variant="outline">
              Manage
            </Button>
          </Flex>
        </Container>
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
