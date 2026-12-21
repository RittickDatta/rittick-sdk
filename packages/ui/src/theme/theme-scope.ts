import type { CSSProperties } from "react";
import { useScopeBrand, useTheme, useVisualStyle } from "./theme-provider.js";
import type { VisualStyle } from "./theme-provider.js";

export function useThemeScope(visualStyle?: VisualStyle) {
  const brand = useScopeBrand(visualStyle);
  const { semantic, resolvedColorMode, reducedMotion } = useTheme();
  const style: CSSProperties & Record<`--rittick-${string}`, string> = {
    colorScheme: resolvedColorMode,
    "--rittick-primary": brand.primary,
    "--rittick-accent": brand.accent,
    "--rittick-font-family": brand.fontFamily,
    "--rittick-font-family-mono": brand.fontFamilyMono,
    "--rittick-background": semantic.background,
    "--rittick-foreground": semantic.foreground,
    "--rittick-surface": semantic.surface,
    "--rittick-border": semantic.border,
    "--rittick-focus": semantic.focus,
    "--rittick-muted": semantic.muted,
    "--rittick-success": semantic.success,
    "--rittick-warning": semantic.warning,
    "--rittick-danger": semantic.danger,
  };

  return {
    "data-rittick-visual-style": useVisualStyle(visualStyle),
    "data-rittick-color-mode": resolvedColorMode,
    "data-rittick-motion-preference":
      reducedMotion === undefined ? "system" : reducedMotion ? "reduce" : "full",
    style,
  };
}
