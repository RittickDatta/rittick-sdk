import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Card, Field, RangeSlider, Slider, VStack } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/Slider and RangeSlider",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Card>
          <VStack gap="sm">
            <Field label="Volume">
              {(props) => <Slider {...props} min={0} max={10} defaultValue={5} />}
            </Field>
            <RangeSlider
              legend="Price range"
              lowerLabel="From"
              upperLabel="To"
              min={0}
              max={10}
              defaultValue={[2, 8]}
            />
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
