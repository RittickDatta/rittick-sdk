import type { Meta, StoryObj } from "@storybook/react-vite";
import type { CSSProperties } from "react";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { useTheme, useVisualStyle } from "./index.js";
import type { ResolvedColorMode, VisualStyle } from "./index.js";

function SurfaceExample() {
  const { brand, semantic } = useTheme();
  const style = useVisualStyle();
  const tint = `color-mix(in srgb, ${brand.primary} 16%, ${semantic.surface})`;
  const samples = {
    claymorphism: {
      background: tint,
      borderRadius: "1.25rem",
      boxShadow: "0 0.35rem 0.65rem rgb(0 0 0 / 20%), inset 0 2px 6px rgb(255 255 255 / 20%)",
    },
    neumorphism: {
      background: semantic.background,
      borderRadius: "1rem",
      boxShadow: "5px 5px 10px rgb(0 0 0 / 25%), -5px -5px 10px rgb(255 255 255 / 18%)",
    },
    skeuomorphism: {
      background: `linear-gradient(${tint}, ${semantic.background})`,
      borderRadius: "0.5rem",
      boxShadow: "inset 0 1px 0 rgb(255 255 255 / 50%), 0 3px 2px rgb(0 0 0 / 25%)",
    },
    glassmorphism: {
      background: `linear-gradient(135deg, ${tint}, ${semantic.surface})`,
      border: `1px solid ${semantic.border}`,
      borderRadius: "0.75rem",
      boxShadow: "inset 0 1px 0 rgb(255 255 255 / 35%)",
    },
    cyberpunk: {
      background: semantic.background,
      border: `2px solid ${brand.accent}`,
      boxShadow: `0 0 0.7rem ${brand.accent}`,
    },
    neubrutalism: {
      background: tint,
      border: `2px solid ${semantic.foreground}`,
      boxShadow: `4px 4px 0 ${semantic.foreground}`,
    },
  } satisfies Record<VisualStyle, CSSProperties>;

  return <div style={{ padding: "1rem", ...samples[style] }}>Example surface</div>;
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
