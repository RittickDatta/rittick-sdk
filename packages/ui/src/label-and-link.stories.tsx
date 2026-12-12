import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId } from "react";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Label, Link, Text, useVisualStyle } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

function Example({ label, linkText, href, target }: Omit<StoryArgs, "colorMode">) {
  const fieldId = useId();
  const visualStyle = useVisualStyle();

  return (
    <div style={{ display: "grid", gap: "0.5rem" }}>
      <Label htmlFor={fieldId}>{label}</Label>
      <input
        id={fieldId}
        type="email"
        data-rittick-appearance="field"
        data-rittick-visual-style={visualStyle}
        data-rittick-focus
      />
      <Text size="sm">
        Read our{" "}
        <Link href={href} target={target}>
          {linkText}
        </Link>
        .
      </Text>
    </div>
  );
}

interface StoryArgs {
  colorMode: ResolvedColorMode;
  label: string;
  linkText: string;
  href: string;
  target: "_self" | "_blank";
}

const meta = {
  title: "Components/Label and Link",
  args: {
    label: "Email address",
    linkText: "privacy notice",
    href: "#privacy-details",
    target: "_self",
  },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    label: { control: "text" },
    linkText: { control: "text" },
    href: { control: "text" },
    target: { control: "radio", options: ["_self", "_blank"] },
  },
  parameters: { controls: { include: ["colorMode", "label", "linkText", "href", "target"] } },
  render: ({ colorMode, label, linkText, href, target }) => (
    <>
      <VisualStyleShowcase
        colorMode={colorMode}
        renderExample={() => (
          <Example label={label} linkText={linkText} href={href} target={target} />
        )}
      />
      <p id="privacy-details">This example does not submit or store your email address.</p>
    </>
  ),
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
