import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Card, Field, OTPInput, TagInput, VStack } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/OTPInput and TagInput",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Card>
          <VStack gap="sm">
            <Field label="Verification code" description="Enter the six-digit code." required>
              {(props) => <OTPInput {...props} name="code" />}
            </Field>
            <Field label="Project tags" description="Press Enter to add a tag.">
              {(props) => <TagInput {...props} name="tags" defaultTags={["Docs"]} />}
            </Field>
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
