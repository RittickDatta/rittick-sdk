import type { ResolvedColorMode } from "../src/theme/color-modes.js";
import { semanticTokensByMode } from "../src/theme/color-modes.js";
import type { SemanticTokens } from "../src/theme/tokens.js";

export const paletteModes = ["light", "dark"] as const;
export const paletteFields = {
  background: "Background",
  surface: "Surface",
  foreground: "Foreground",
  border: "Border",
} as const;

export const paletteKeys = Object.keys(paletteFields) as (keyof typeof paletteFields)[];

export function paletteGlobal(mode: ResolvedColorMode, field: keyof typeof paletteFields) {
  return `palette-${mode}-${field}`;
}

export function readPalette(
  mode: ResolvedColorMode,
  globals: Record<string, unknown>,
): Pick<SemanticTokens, keyof typeof paletteFields> {
  return Object.fromEntries(
    paletteKeys.map((field) => {
      const value = globals[paletteGlobal(mode, field)];
      return [
        field,
        typeof value === "string" && /^#[0-9a-f]{6}$/iu.test(value)
          ? value
          : semanticTokensByMode[mode][field],
      ];
    }),
  ) as Pick<SemanticTokens, keyof typeof paletteFields>;
}
