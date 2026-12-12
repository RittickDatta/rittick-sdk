// @vitest-environment node

import { renderToString } from "react-dom/server";
import { expect, it } from "vitest";
import { ThemeProvider, useTheme, useVisualStyle } from "../src/index.js";

import { ThemePortal } from "../src/theme/theme-portal.js";

function Readout() {
  return <span>{`${useTheme().resolvedColorMode} ${useVisualStyle()}`}</span>;
}

it.each([
  ["light", "light"],
  ["dark", "dark"],
  ["system", "light"],
] as const)("renders %s as %s in Node", (colorMode, expectedMode) => {
  expect(
    renderToString(
      <ThemeProvider colorMode={colorMode}>
        <Readout />
      </ThemeProvider>,
    ),
  ).toBe(`<span>${expectedMode} claymorphism</span>`);
});

it("omits the portal from the server markup without browser globals", () => {
  expect(
    renderToString(
      <ThemeProvider colorMode="system">
        <Readout />
        <ThemePortal>Portal content</ThemePortal>
      </ThemeProvider>,
    ),
  ).toBe("<span>light claymorphism</span>");
});
