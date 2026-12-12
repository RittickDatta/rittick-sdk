import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Button } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  label: string;
  size: "sm" | "md" | "lg";
  variant: "solid" | "outline";
  disabled: boolean;
  loading: boolean;
}

const meta = {
  title: "Components/Button",
  args: { label: "Save changes", size: "lg", variant: "solid", disabled: false, loading: false },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    label: { control: "text" },
    size: { control: "radio", options: ["sm", "md", "lg"] },
    variant: { control: "radio", options: ["solid", "outline"] },
    disabled: { control: "boolean" },
    loading: { control: "boolean" },
  },
  parameters: {
    controls: { include: ["colorMode", "label", "size", "variant", "disabled", "loading"] },
  },
  render: ({ colorMode, label, size, variant, disabled, loading }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <div style={{ display: "grid", gap: "0.5rem" }}>
          <Button size={size} variant={variant} disabled={disabled} loading={loading}>
            {label}
          </Button>
          <Button variant="outline" size="sm">
            Preview
          </Button>
          <Button disabled>Unavailable</Button>
          <Button loading>Saving</Button>
        </div>
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
