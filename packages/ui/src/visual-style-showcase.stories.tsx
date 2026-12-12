import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { useTheme } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

function SurfaceExample() {
  const { brand, semantic, visualStyle } = useTheme();
  const variables: CSSProperties & Record<`--rittick-${string}`, string> = {
    "--rittick-primary": brand.primary,
    "--rittick-accent": brand.accent,
    "--rittick-background": semantic.background,
    "--rittick-surface": semantic.surface,
    "--rittick-foreground": semantic.foreground,
    "--rittick-border": semantic.border,
    "--rittick-muted": semantic.muted,
    "--rittick-danger": semantic.danger,
    "--rittick-focus": semantic.focus,
  };
  return (
    <div
      data-rittick-appearance="surface"
      data-rittick-visual-style={visualStyle}
      style={variables}
    >
      <div style={{ display: "grid", gap: "0.75rem" }}>
        <button
          type="button"
          data-rittick-appearance="control"
          data-rittick-visual-style={visualStyle}
          data-rittick-focus
          data-rittick-target
          data-rittick-motion
        >
          Save
        </button>
        <button
          type="button"
          data-rittick-appearance="control"
          data-rittick-visual-style={visualStyle}
          disabled
        >
          Unavailable
        </button>
        <button
          type="button"
          data-rittick-appearance="control"
          data-rittick-visual-style={visualStyle}
          aria-busy="true"
          disabled
        >
          Saving
        </button>
        <label>
          Email
          <input
            type="email"
            data-rittick-appearance="field"
            data-rittick-visual-style={visualStyle}
            data-rittick-focus
            aria-invalid="true"
            aria-describedby={`${visualStyle}-email-error`}
          />
        </label>
        <span id={`${visualStyle}-email-error`}>Enter a valid email address.</span>
      </div>
    </div>
  );
}
const meta = {
  title: "Development/Visual Style Showcase",
  render: ({ colorMode }) => (
    <VisualStyleShowcase colorMode={colorMode} renderExample={() => <SurfaceExample />} />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;

type Story = StoryObj<{ colorMode: ResolvedColorMode }>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
