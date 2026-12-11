import { expect, it } from "vitest";
import {
  defaultBrandTokens,
  defaultSemanticTokens,
  defaultVisualStyleTokens,
} from "../src/theme/tokens.js";

it("defines independent brand colors and typography", () => {
  expect(defaultBrandTokens.primary).toMatch(/^#[0-9a-f]{6}$/i);
  expect(defaultBrandTokens.accent).toMatch(/^#[0-9a-f]{6}$/i);
  expect(defaultBrandTokens.primary).not.toBe(defaultBrandTokens.accent);
  expect(defaultBrandTokens.fontFamily).not.toBe(defaultBrandTokens.fontFamilyMono);
});

it("defines distinct semantic colors for text, focus, and status", () => {
  const colors = Object.values(defaultSemanticTokens);
  expect(colors).toHaveLength(9);
  expect(colors.every((color) => /^#[0-9a-f]{6}$/i.test(color))).toBe(true);
  expect(new Set(colors).size).toBe(colors.length);
});

it("defines a raised, rounded baseline appearance with millisecond motion", () => {
  expect(defaultVisualStyleTokens.elevation).toBeGreaterThan(0);
  expect(defaultVisualStyleTokens.shadow).toContain("inset");
  expect(defaultVisualStyleTokens.radius).toMatch(/^\d+(\.\d+)?rem$/);
  expect(Number.parseFloat(defaultVisualStyleTokens.radius)).toBeGreaterThan(0);
  expect(defaultVisualStyleTokens.transitionDuration).toMatch(/^\d+ms$/);
  expect(Number.parseInt(defaultVisualStyleTokens.transitionDuration, 10)).toBeGreaterThan(0);
});
