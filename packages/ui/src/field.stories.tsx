import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Field, Fieldset, VStack, useVisualStyle } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  showError: boolean;
  disabled: boolean;
}

function ContactFields({ showError, disabled }: Omit<StoryArgs, "colorMode">) {
  const visualStyle = useVisualStyle();

  return (
    <Fieldset legend="Contact details" disabled={disabled}>
      <VStack gap="sm">
        <Field
          label="Email address"
          description="Use your work email."
          error={showError ? "Enter a valid email address." : ""}
          required
        >
          {(props) => (
            <input
              {...props}
              type="email"
              name="email"
              autoComplete="email"
              defaultValue="alex@example.com"
              data-rittick-appearance="field"
              data-rittick-visual-style={visualStyle}
              data-rittick-focus=""
              style={{ minInlineSize: 0 }}
            />
          )}
        </Field>
        <Field label="Contact method">
          {(props) => (
            <select
              {...props}
              name="contactMethod"
              data-rittick-appearance="field"
              data-rittick-visual-style={visualStyle}
              data-rittick-focus=""
            >
              <option>Email</option>
              <option>Phone</option>
            </select>
          )}
        </Field>
      </VStack>
    </Fieldset>
  );
}

const meta = {
  title: "Components/Field and Fieldset",
  args: { showError: true, disabled: false },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    showError: { control: "boolean" },
    disabled: { control: "boolean" },
  },
  render: ({ colorMode, showError, disabled }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => <ContactFields showError={showError} disabled={disabled} />}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
