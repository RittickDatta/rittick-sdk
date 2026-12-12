import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Box, Button, Flex, Grid, Heading, Text } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/Flex and Grid",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <>
          <Flex
            as="header"
            align="center"
            justify="space-between"
            gap="sm"
            wrap
            style={{ marginBottom: "0.75rem" }}
          >
            <Heading as="h3" size="sm">
              Project status
            </Heading>
            <Button size="sm" variant="outline">
              Details
            </Button>
          </Flex>
          <Grid
            as="section"
            aria-label="Project metrics"
            columns="repeat(auto-fit, minmax(min(100%, 7rem), 1fr))"
            gap="sm"
          >
            <Box padding="sm" style={{ border: "1px solid currentColor", borderRadius: "0.25rem" }}>
              <Text size="sm">Open tasks</Text>
              <Text>12</Text>
            </Box>
            <Box padding="sm" style={{ border: "1px solid currentColor", borderRadius: "0.25rem" }}>
              <Text size="sm">Completed</Text>
              <Text>24</Text>
            </Box>
          </Grid>
        </>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;

type Story = StoryObj<{ colorMode: ResolvedColorMode }>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
