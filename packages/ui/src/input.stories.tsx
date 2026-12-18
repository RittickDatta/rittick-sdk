import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Field, Input, VStack } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  disabled: boolean;
  readOnly: boolean;
}

const meta = {
  title: "Components/Input",
  args: { disabled: false, readOnly: false },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    disabled: { control: "boolean" },
    readOnly: { control: "boolean" },
  },
  render: ({ colorMode, disabled, readOnly }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <VStack gap="sm">
          <Field label="Display name" disabled={disabled} description="Shown on your profile.">
            {(props) => (
              <Input {...props} name="displayName" placeholder="Ada Lovelace" readOnly={readOnly} />
            )}
          </Field>
          <Field label="Work email" error="Enter a valid email address." required>
            {(props) => <Input {...props} type="email" name="email" defaultValue="ada@" />}
          </Field>
        </VStack>
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
