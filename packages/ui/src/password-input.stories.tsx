import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Field, PasswordInput } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  disabled: boolean;
}

const meta = {
  title: "Components/PasswordInput",
  args: { disabled: false },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    disabled: { control: "boolean" },
  },
  render: ({ colorMode, disabled }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Field
          label="Password"
          description="Use your account password."
          required
          disabled={disabled}
        >
          {(props) => <PasswordInput {...props} name="password" defaultValue="example-only" />}
        </Field>
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
