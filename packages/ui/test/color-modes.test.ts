// @vitest-environment node

import { expect, it } from "vitest";
import { semanticTokensByMode } from "../src/theme/color-modes.js";
import { defaultSemanticTokens } from "../src/theme/tokens.js";

function luminance(hex: string): number {
  const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((offset) => {
    const srgb = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(first: string, second: string): number {
  const firstLuminance = luminance(first);
  const secondLuminance = luminance(second);
  return (
    (Math.max(firstLuminance, secondLuminance) + 0.05) /
    (Math.min(firstLuminance, secondLuminance) + 0.05)
  );
}

it("retains the foundational light palette and gives dark mode lighter text", () => {
  const { light, dark } = semanticTokensByMode;
  expect(light).toBe(defaultSemanticTokens);
  expect(luminance(light.foreground)).toBeLessThan(luminance(light.background));
  expect(luminance(dark.foreground)).toBeGreaterThan(luminance(dark.background));
  expect(dark.surface).not.toBe(dark.background);
});

it.each(["light", "dark"] as const)("gives the %s palette sufficient token contrast", (mode) => {
  const palette = semanticTokensByMode[mode];
  for (const backdrop of ["background", "surface"] as const) {
    for (const role of ["foreground", "muted", "success", "warning", "danger"] as const) {
      expect(
        contrastRatio(palette[role], palette[backdrop]),
        `${role} on ${backdrop}`,
      ).toBeGreaterThanOrEqual(4.5);
    }
    for (const role of ["border", "focus"] as const) {
      expect(
        contrastRatio(palette[role], palette[backdrop]),
        `${role} on ${backdrop}`,
      ).toBeGreaterThanOrEqual(3);
    }
  }
});
