import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { useThemeScope } from "./theme/theme-scope.js";
import type { BrandTokens, ResolvedColorMode } from "./index.js";

const customBrand = {
  primary: "#0f766e",
  accent: "#b45309",
  fontFamily: "Georgia, serif",
  fontFamilyMono: "Consolas, monospace",
} satisfies BrandTokens;

function SurfaceExample() {
  const scope = useThemeScope();
  const visualStyle = scope["data-rittick-visual-style"];
  return (
    <div {...scope} data-rittick-appearance="surface">
      <div style={{ display: "grid", gap: "0.75rem" }}>
        <div
          aria-label="Brand colors"
          role="group"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.5rem",
            fontFamily: "var(--rittick-font-family-mono)",
            fontSize: "0.75rem",
          }}
        >
          <span>
            <span
              data-brand-swatch="primary"
              aria-hidden="true"
              style={{
                display: "inline-block",
                inlineSize: "0.75em",
                blockSize: "0.75em",
                backgroundColor: "var(--rittick-primary)",
                marginInlineEnd: "0.25em",
              }}
            />
            Primary
          </span>
          <span>
            <span
              data-brand-swatch="accent"
              aria-hidden="true"
              style={{
                display: "inline-block",
                inlineSize: "0.75em",
                blockSize: "0.75em",
                backgroundColor: "var(--rittick-accent)",
                marginInlineEnd: "0.25em",
              }}
            />
            Accent
          </span>
        </div>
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
        <label style={{ display: "grid", gap: "0.25rem" }}>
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
interface ShowcaseArgs {
  colorMode: ResolvedColorMode;
  branded?: boolean;
}

const meta = {
  title: "Development/Visual Style Showcase",
  render: ({ colorMode, branded }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      {...(branded ? { brand: customBrand } : {})}
      renderExample={() => <SurfaceExample />}
    />
  ),
} satisfies Meta<ShowcaseArgs>;

export default meta;

type Story = StoryObj<ShowcaseArgs>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };

export const BrandedLight: Story = { args: { colorMode: "light", branded: true } };
export const BrandedDark: Story = { args: { colorMode: "dark", branded: true } };
