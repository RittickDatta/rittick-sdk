import { createContext, use, useMemo, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { semanticTokensByMode } from "./color-modes.js";
import type { ResolvedColorMode } from "./color-modes.js";
import { defaultBrandTokens } from "./tokens.js";
import type { BrandTokens, SemanticTokens } from "./tokens.js";

export type ColorMode = ResolvedColorMode | "system";

export type VisualStyle =
  "claymorphism" | "neumorphism" | "skeuomorphism" | "glassmorphism" | "cyberpunk" | "neubrutalism";

export interface Theme {
  readonly colorMode: ColorMode;
  readonly resolvedColorMode: ResolvedColorMode;
  readonly visualStyle: VisualStyle;
  readonly brand: BrandTokens;
  readonly semantic: SemanticTokens;
  readonly reducedMotion: boolean | undefined;
}

export interface ThemeProviderProps {
  readonly children?: ReactNode;
  readonly colorMode?: ColorMode;
  readonly visualStyle?: VisualStyle;
  readonly brand?: Partial<BrandTokens>;
  readonly semantic?: Partial<SemanticTokens>;
  readonly reducedMotion?: boolean;
}

const palettes: Record<
  VisualStyle,
  Record<ResolvedColorMode, Pick<BrandTokens, "primary" | "accent">>
> = {
  claymorphism: { light: defaultBrandTokens, dark: { primary: "#ada4ff", accent: "#c4a1ff" } },
  neumorphism: {
    light: { primary: "#475e7a", accent: "#8297b2" },
    dark: { primary: "#aec7e5", accent: "#7994b4" },
  },
  skeuomorphism: {
    light: { primary: "#805121", accent: "#d6a253" },
    dark: { primary: "#f4c880", accent: "#ce9442" },
  },
  glassmorphism: {
    light: { primary: "#6231a6", accent: "#ad237b" },
    dark: { primary: "#d5baff", accent: "#ff91d8" },
  },
  cyberpunk: {
    light: { primary: "#006478", accent: "#ac197e" },
    dark: { primary: "#28eafa", accent: "#ff83e3" },
  },
  neubrutalism: {
    light: { primary: "#a41159", accent: "#ffdc26" },
    dark: { primary: "#ff9ace", accent: "#ffe347" },
  },
};

interface ThemeContextValue {
  readonly brandOverrides: Partial<BrandTokens>;
  readonly theme: Theme;
  readonly semanticOverrides: Partial<SemanticTokens>;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: {
    colorMode: "light",
    resolvedColorMode: "light",
    visualStyle: "claymorphism",
    brand: defaultBrandTokens,
    semantic: semanticTokensByMode.light,
    reducedMotion: undefined,
  },
  brandOverrides: {},
  semanticOverrides: {},
});

const darkModeQuery = "(prefers-color-scheme: dark)";

function lightModeSnapshot(): ResolvedColorMode {
  return "light";
}

function subscribeToNothing(): () => void {
  return () => {};
}

function subscribeToSystemColorMode(onChange: () => void): () => void {
  const query = window.matchMedia?.(darkModeQuery);
  query?.addEventListener("change", onChange);
  return () => query?.removeEventListener("change", onChange);
}

function getSystemColorMode(): ResolvedColorMode {
  return window.matchMedia?.(darkModeQuery).matches ? "dark" : "light";
}

export function ThemeProvider({
  children,
  colorMode,
  visualStyle,
  brand,
  semantic,
  reducedMotion,
}: ThemeProviderProps) {
  const parent = use(ThemeContext);
  const mode = colorMode ?? parent.theme.colorMode;
  const followsSystem = mode === "system";
  const systemMode = useSyncExternalStore(
    followsSystem ? subscribeToSystemColorMode : subscribeToNothing,
    followsSystem ? getSystemColorMode : lightModeSnapshot,
    lightModeSnapshot,
  );
  const resolvedColorMode = mode === "system" ? systemMode : mode;

  const value = useMemo<ThemeContextValue>(() => {
    const activeStyle = visualStyle ?? parent.theme.visualStyle;
    const brandOverrides = { ...parent.brandOverrides, ...brand };
    const semanticOverrides = { ...parent.semanticOverrides, ...semantic };
    return {
      theme: {
        colorMode: mode,
        resolvedColorMode,
        visualStyle: activeStyle,
        brand: {
          ...defaultBrandTokens,
          ...palettes[activeStyle][resolvedColorMode],
          ...brandOverrides,
        },
        semantic: { ...semanticTokensByMode[resolvedColorMode], ...semanticOverrides },
        reducedMotion: reducedMotion ?? parent.theme.reducedMotion,
      },
      brandOverrides,
      semanticOverrides,
    };
  }, [brand, mode, parent, reducedMotion, resolvedColorMode, semantic, visualStyle]);

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useTheme(): Theme {
  return use(ThemeContext).theme;
}

export function useVisualStyle(override?: VisualStyle): VisualStyle {
  const { visualStyle } = useTheme();
  return override ?? visualStyle;
}

export function useScopeBrand(override?: VisualStyle) {
  const { theme, brandOverrides } = use(ThemeContext);
  if (!override || override === theme.visualStyle) return theme.brand;
  return {
    ...defaultBrandTokens,
    ...palettes[override][theme.resolvedColorMode],
    ...brandOverrides,
  };
}
