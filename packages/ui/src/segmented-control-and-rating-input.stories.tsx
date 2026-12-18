import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Card, RatingInput, SegmentedControl, VStack } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const options = [
  { value: "list", label: "List" },
  { value: "grid", label: "Grid" },
  { value: "map", label: "Map", disabled: true },
];

const meta = {
  title: "Components/SegmentedControl and RatingInput",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Card>
          <VStack gap="md">
            <SegmentedControl legend="Project view" options={options} defaultValue="list" />
            <RatingInput legend="Quality" defaultValue={3} />
          </VStack>
        </Card>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
