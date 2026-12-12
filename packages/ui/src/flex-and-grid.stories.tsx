import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Box, Button, Flex, Grid, Heading, Text } from "./index.js";
import type { FlexProps, ResolvedColorMode } from "./index.js";

type LayoutStoryArgs = Required<
  Pick<FlexProps, "direction" | "gap" | "wrap" | "align" | "justify">
> & {
  colorMode: ResolvedColorMode;
  gridColumns: "responsive" | "one" | "two";
};

const gridTracks = {
  responsive: "repeat(auto-fit, minmax(min(100%, 7rem), 1fr))",
  one: 1,
  two: 2,
} as const;

const meta = {
  title: "Components/Flex and Grid",
  args: {
    direction: "row",
    gap: "sm",
    wrap: true,
    align: "center",
    justify: "space-between",
    gridColumns: "responsive",
  },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    direction: {
      name: "Flex direction",
      control: "radio",
      options: ["row", "column"],
      description: "Changes the layout of the Project status heading and Details button.",
    },
    gap: { name: "Flex gap", control: "radio", options: ["none", "sm", "md", "lg"] },
    wrap: { name: "Flex wrap", control: "boolean" },
    align: {
      name: "Flex align",
      control: "select",
      options: ["start", "center", "end", "stretch"],
    },
    justify: {
      name: "Flex justify",
      control: "select",
      options: ["start", "center", "end", "space-between"],
    },
    gridColumns: {
      name: "Grid columns",
      control: "select",
      options: ["responsive", "one", "two"],
      description: "Changes the number of columns in Project metrics.",
    },
  },
  parameters: {
    controls: {
      include: [
        "colorMode",
        "Flex direction",
        "Flex gap",
        "Flex wrap",
        "Flex align",
        "Flex justify",
        "Grid columns",
      ],
    },
  },
  render: ({ colorMode, direction, gap, wrap, align, justify, gridColumns }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <>
          <Flex
            as="header"
            direction={direction}
            align={align}
            justify={justify}
            gap={gap}
            wrap={wrap}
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
            columns={gridTracks[gridColumns]}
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
} satisfies Meta<LayoutStoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
