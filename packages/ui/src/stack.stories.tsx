import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Button, Heading, HStack, Separator, Stack, Text, VStack } from "./index.js";
import type { ResolvedColorMode, StackProps } from "./index.js";

type StackStoryArgs = Required<
  Pick<StackProps<"div" | "section">, "as" | "padding" | "gap" | "direction" | "wrap">
> & {
  colorMode: ResolvedColorMode;
};

const meta = {
  title: "Components/Stack",
  args: { as: "section", padding: "sm", gap: "sm", direction: "row", wrap: true },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    as: {
      control: "radio",
      options: ["section", "div"],
      description: "Element for the workspace layout.",
    },
    padding: {
      control: "radio",
      options: ["none", "sm", "md", "lg"],
      description: "Padding around the workspace layout.",
    },
    gap: {
      control: "radio",
      options: ["none", "sm", "md", "lg"],
      description: "Spacing between workspace sections.",
    },
    direction: {
      control: "radio",
      options: ["row", "column"],
      description: "Direction of the team member details.",
    },
    wrap: {
      control: "boolean",
      description: "Allows the workspace action buttons to wrap in narrow panels.",
    },
  },
  parameters: { controls: { include: ["colorMode", "as", "padding", "gap", "direction", "wrap"] } },
  render: ({ colorMode, as, padding, gap, direction, wrap }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <VStack as={as} role="region" aria-label="Workspace settings" gap={gap} padding={padding}>
          <Heading as="h3" size="sm">
            Workspace
          </Heading>
          <Stack direction={direction} gap="sm" wrap role="group" aria-label="Team member details">
            <Text as="span" size="sm">
              Team members
            </Text>
            <Text as="span" size="sm" tone="muted">
              8 active
            </Text>
          </Stack>
          <Separator decorative />
          <HStack gap="sm" wrap={wrap} role="group" aria-label="Workspace actions">
            <Button size="sm">Manage access</Button>
            <Button size="sm" variant="outline">
              Invite member
            </Button>
          </HStack>
        </VStack>
      )}
    />
  ),
} satisfies Meta<StackStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
