import { createContext, use } from "react";
import { paletteGlobal, paletteKeys, readPalette } from "./palette.js";
import type { BrandTokens, ResolvedColorMode } from "../src/index.js";

export const StorybookBrandContext = createContext<Partial<BrandTokens>>({});

export function useStorybookBrand(brand?: Partial<BrandTokens>): Partial<BrandTokens> {
  return { ...brand, ...use(StorybookBrandContext) };
}

export const StorybookPaletteContext = createContext<Record<string, unknown>>({});

export function useStorybookPalette(mode: ResolvedColorMode) {
  return readPalette(mode, use(StorybookPaletteContext));
}

export function useHasStorybookPalette(mode: ResolvedColorMode) {
  const globals = use(StorybookPaletteContext);
  return paletteKeys.some((field) => Boolean(globals[paletteGlobal(mode, field)]));
}
