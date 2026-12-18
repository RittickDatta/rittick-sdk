import React from "react";
import { AddonPanel } from "storybook/internal/components";
import { addons, types, useGlobals } from "storybook/manager-api";
import { defaultBrandTokens } from "../src/theme/tokens.js";
import { paletteFields, paletteGlobal, paletteKeys, paletteModes, readPalette } from "./palette.js";

function BrandColors(): React.ReactElement {
  const [globals, updateGlobals] = useGlobals();

  return (
    <div
      role="group"
      aria-label="Brand colors"
      style={{ display: "flex", alignItems: "center", gap: 8, paddingInline: 8, fontSize: 12 }}
    >
      {(["primary", "accent"] as const).map((color) => {
        const key = color === "primary" ? "brandPrimary" : "brandAccent";
        const label = color === "primary" ? "Primary" : "Accent";
        return (
          <label key={color} style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {label}
            <input
              aria-label={`Brand ${color}`}
              type="color"
              value={globals[key] || defaultBrandTokens[color]}
              onChange={(event) => updateGlobals({ [key]: event.currentTarget.value })}
              style={{ inlineSize: 28, blockSize: 24, cursor: "pointer" }}
            />
          </label>
        );
      })}
      <button
        type="button"
        disabled={!globals.brandPrimary && !globals.brandAccent}
        onClick={() => updateGlobals({ brandPrimary: "", brandAccent: "" })}
      >
        Reset brand
      </button>
    </div>
  );
}

function PalettePanel(): React.ReactElement {
  const [globals, updateGlobals] = useGlobals();
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 16, padding: 16 }}>
      {paletteModes.map((mode) => {
        const palette = readPalette(mode, globals);
        const keys = paletteKeys.map((field) => paletteGlobal(mode, field));
        return (
          <fieldset
            key={mode}
            style={{ border: "1px solid currentColor", borderRadius: 6, padding: 12 }}
          >
            <legend>{mode === "light" ? "Light palette" : "Dark palette"}</legend>
            <div
              style={{ display: "grid", gap: 8, gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}
            >
              {paletteKeys.map((field) => {
                const key = paletteGlobal(mode, field);
                return (
                  <label key={key} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {paletteFields[field]}
                    <input
                      type="color"
                      value={palette[field]}
                      onChange={(event) => updateGlobals({ [key]: event.currentTarget.value })}
                    />
                  </label>
                );
              })}
            </div>
            <button
              type="button"
              style={{ marginTop: 12 }}
              disabled={!keys.some((key) => globals[key])}
              onClick={() => updateGlobals(Object.fromEntries(keys.map((key) => [key, ""])))}
            >
              Reset {mode} palette
            </button>
          </fieldset>
        );
      })}
    </div>
  );
}

addons.register("rittick/brand", () => {
  addons.add("rittick/brand/colors", {
    title: "Brand colors",
    type: types.TOOL,
    match: ({ viewMode }) => viewMode === "story",
    render: BrandColors,
  });
  addons.add("rittick/brand/palette", {
    title: "Palette",
    type: types.PANEL,
    render: ({ active }) => (
      <AddonPanel active={Boolean(active)}>
        <PalettePanel />
      </AddonPanel>
    ),
  });
});
