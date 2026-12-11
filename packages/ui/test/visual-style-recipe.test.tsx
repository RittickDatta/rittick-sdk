import { renderHook } from "@testing-library/react";
import type { PropsWithChildren } from "react";
import { expect, it } from "vitest";
import { ThemeProvider, useVisualStyle } from "../src/index.js";
import type { VisualStyle } from "../src/index.js";
import { useVisualStyleRecipe } from "../src/theme/visual-style-recipe.js";

const recipes = {
  claymorphism: "clay",
  glassmorphism: "glass",
  cyberpunk: "cyber",
};

function NestedTheme({ children }: PropsWithChildren) {
  return (
    <ThemeProvider visualStyle="glassmorphism">
      <ThemeProvider>{children}</ThemeProvider>
    </ThemeProvider>
  );
}

it("uses Claymorphism without an explicit style at any scope", () => {
  const { result } = renderHook(() => useVisualStyleRecipe(recipes));
  expect(result.current).toBe("clay");
});

it("uses the inherited provider recipe and gives an explicit component style precedence", () => {
  const { result, rerender } = renderHook(
    ({ override }: { override: VisualStyle | undefined }) =>
      useVisualStyleRecipe(recipes, override),
    { initialProps: { override: undefined }, wrapper: NestedTheme },
  );
  expect(result.current).toBe("glass");
  rerender({ override: "cyberpunk" });
  expect(result.current).toBe("cyber");
});

it("falls back to the Claymorphism recipe while preserving the selected theme style", () => {
  const { result } = renderHook(
    () => ({
      recipe: useVisualStyleRecipe(recipes, "neubrutalism"),
      themeStyle: useVisualStyle(),
    }),
    { wrapper: NestedTheme },
  );
  expect(result.current).toEqual({ recipe: "clay", themeStyle: "glassmorphism" });
});
