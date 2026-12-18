import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Field, Select } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/Select",
  argTypes: { colorMode: { control: "radio", options: ["light", "dark"] } },
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Field label="Delivery" description="Choose a delivery method." required>
          {(props) => (
            <Select {...props} name="delivery" defaultValue="">
              <option value="" disabled>
                Choose a method
              </option>
              <optgroup label="Shipping">
                <option value="standard">Standard</option>
                <option value="express">Express</option>
                <option value="overnight" disabled>
                  Overnight
                </option>
              </optgroup>
            </Select>
          )}
        </Field>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
