import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Button, Heading, HStack, Separator, Stack, Text, VStack } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/Stack",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <VStack as="section" aria-label="Workspace settings" gap="sm" padding="sm">
          <Heading as="h3" size="sm">
            Workspace
          </Heading>
          <Stack direction="row" gap="sm" wrap>
            <Text as="span" size="sm">
              Team members
            </Text>
            <Text as="span" size="sm" tone="muted">
              8 active
            </Text>
          </Stack>
          <Separator decorative />
          <HStack gap="sm" wrap role="group" aria-label="Workspace actions">
            <Button size="sm">Manage access</Button>
            <Button size="sm" variant="outline">
              Invite member
            </Button>
          </HStack>
        </VStack>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;

type Story = StoryObj<{ colorMode: ResolvedColorMode }>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
