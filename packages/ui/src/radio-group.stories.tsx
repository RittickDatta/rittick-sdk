import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Card, Label, RadioGroup, RadioGroupItem } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  disabled: boolean;
}

const labelStyle = { display: "inline-flex", alignItems: "center", gap: "0.5rem" } as const;

const meta = {
  title: "Components/RadioGroup",
  args: { disabled: false },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    disabled: { control: "boolean" },
  },
  render: ({ colorMode, disabled }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Card>
          <RadioGroup legend="Delivery method" defaultValue="standard" disabled={disabled}>
            <Label style={labelStyle}>
              <RadioGroupItem value="standard" /> Standard delivery
            </Label>
            <Label style={labelStyle}>
              <RadioGroupItem value="overnight" disabled /> Overnight delivery
            </Label>
            <Label style={labelStyle}>
              <RadioGroupItem value="express" /> Express delivery
            </Label>
          </RadioGroup>
        </Card>
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
