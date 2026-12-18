import type { Meta, StoryObj } from "@storybook/react-vite";
import { Button, Field, InputGroup, NumberInput, Text } from "./index.js";
import type { ResolvedColorMode } from "./index.js";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  showCurrency: boolean;
}

const meta = {
  title: "Components/InputGroup and NumberInput",
  args: { showCurrency: true },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    showCurrency: { control: "boolean" },
  },
  render: ({ colorMode, showCurrency }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <form aria-label="Pricing" onSubmit={(event) => event.preventDefault()}>
          <Field label="Unit price" description="Enter a price in US dollars.">
            {(props) => (
              <InputGroup
                aria-label="Price controls"
                start={
                  showCurrency && (
                    <Text as="span" aria-hidden="true">
                      USD
                    </Text>
                  )
                }
                end={
                  <Button size="sm" type="reset" variant="outline">
                    Reset
                  </Button>
                }
              >
                <NumberInput
                  {...props}
                  name="price"
                  min={1}
                  max={3}
                  step={0.5}
                  defaultValue={2.5}
                />
              </InputGroup>
            )}
          </Field>
        </form>
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
