import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId } from "react";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Label, Link, Text, useVisualStyle } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

function Example() {
  const fieldId = useId();
  const visualStyle = useVisualStyle();

  return (
    <div style={{ display: "grid", gap: "0.5rem" }}>
      <Label htmlFor={fieldId}>Email address</Label>
      <input
        id={fieldId}
        type="email"
        data-rittick-appearance="field"
        data-rittick-visual-style={visualStyle}
        data-rittick-focus
      />
      <Text size="sm">
        Read our <Link href="#privacy-details">privacy notice</Link>.
      </Text>
    </div>
  );
}

const meta = {
  title: "Components/Label and Link",
  render: ({ colorMode }) => (
    <>
      <VisualStyleShowcase colorMode={colorMode} renderExample={() => <Example />} />
      <p id="privacy-details">This example does not submit or store your email address.</p>
    </>
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;

type Story = StoryObj<{ colorMode: ResolvedColorMode }>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
