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

interface ThemeContextValue {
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
    const semanticOverrides = { ...parent.semanticOverrides, ...semantic };
    return {
      theme: {
        colorMode: mode,
        resolvedColorMode,
        visualStyle: visualStyle ?? parent.theme.visualStyle,
        brand: { ...parent.theme.brand, ...brand },
        semantic: { ...semanticTokensByMode[resolvedColorMode], ...semanticOverrides },
        reducedMotion: reducedMotion ?? parent.theme.reducedMotion,
      },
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
