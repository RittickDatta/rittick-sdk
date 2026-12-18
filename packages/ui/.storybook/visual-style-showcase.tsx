import type { ReactNode } from "react";
import { ThemeProvider, useTheme } from "../src/index.js";
import type { BrandTokens, ResolvedColorMode, VisualStyle } from "../src/index.js";

import { useThemeScope } from "../src/theme/theme-scope.js";
import {
  useHasStorybookPalette,
  useStorybookBrand,
  useStorybookPalette,
} from "./storybook-brand.js";

const visualStyles = {
  claymorphism: "Claymorphism",
  neumorphism: "Neumorphism",
  skeuomorphism: "Skeuomorphism",
  glassmorphism: "Glassmorphism",
  cyberpunk: "Cyberpunk",
  neubrutalism: "Neubrutalism",
} satisfies Record<VisualStyle, string>;

interface VisualStyleShowcaseProps {
  colorMode: ResolvedColorMode;
  brand?: Partial<BrandTokens>;
  renderExample: () => ReactNode;
}

function ShowcaseGrid({ renderExample }: Pick<VisualStyleShowcaseProps, "renderExample">) {
  const { semantic, brand, resolvedColorMode } = useTheme();
  const scope = useThemeScope();
  const hasPalette = useHasStorybookPalette(resolvedColorMode);

  return (
    <section
      aria-label="Visual style showcase"
      style={{
        ...(hasPalette ? scope.style : {}),
        background: semantic.background,
        color: semantic.foreground,
        fontFamily: brand.fontFamily,
        padding: "clamp(0.75rem, 4vw, 2rem)",
      }}
    >
      <h1 style={{ margin: "0 0 1rem", fontSize: "1.5rem" }}>Visual style showcase</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))",
          gap: "1rem",
        }}
      >
        {(Object.keys(visualStyles) as VisualStyle[]).map((style) => (
          <ThemeProvider key={style} visualStyle={style}>
            <article
              style={{
                minWidth: 0,
                padding: "1rem",
                background: semantic.surface,
                border: `1px solid ${semantic.border}`,
                borderRadius: "0.75rem",
              }}
            >
              <h2 style={{ margin: "0 0 0.75rem", fontSize: "1rem" }}>{visualStyles[style]}</h2>
              {renderExample()}
            </article>
          </ThemeProvider>
        ))}
      </div>
    </section>
  );
}

export function VisualStyleShowcase({ colorMode, brand, renderExample }: VisualStyleShowcaseProps) {
  const previewBrand = useStorybookBrand(brand);
  const semantic = useStorybookPalette(colorMode);
  return (
    <ThemeProvider colorMode={colorMode} brand={previewBrand} semantic={semantic}>
      <ShowcaseGrid renderExample={renderExample} />
    </ThemeProvider>
  );
}
