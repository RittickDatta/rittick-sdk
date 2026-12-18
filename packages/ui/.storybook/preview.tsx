import type { Preview } from "@storybook/react-vite";
import { ThemeProvider } from "../src/index.js";
import { paletteFields, paletteGlobal, paletteKeys, paletteModes, readPalette } from "./palette.js";
import { StorybookBrandContext, StorybookPaletteContext } from "./storybook-brand.js";
import "@rittick/ui/styles.css";

const paletteGlobals = paletteModes.flatMap((mode) =>
  paletteKeys.map(
    (field) => [paletteGlobal(mode, field), `${mode} ${paletteFields[field]}`] as const,
  ),
);

const preview = {
  globalTypes: {
    ...Object.fromEntries(paletteGlobals.map(([key, description]) => [key, { description }])),
    brandPrimary: { description: "Override the primary brand color" },
    brandAccent: { description: "Override the accent brand color" },
  },
  initialGlobals: {
    ...Object.fromEntries(paletteGlobals.map(([key]) => [key, ""])),
    brandPrimary: "",
    brandAccent: "",
  },
  decorators: [
    (Story, { globals }) => {
      const brand = {
        ...(globals.brandPrimary ? { primary: globals.brandPrimary } : {}),
        ...(globals.brandAccent ? { accent: globals.brandAccent } : {}),
      };
      return (
        <StorybookBrandContext value={brand}>
          <StorybookPaletteContext value={globals}>
            <ThemeProvider brand={brand} semantic={readPalette("light", globals)}>
              <Story />
            </ThemeProvider>
          </StorybookPaletteContext>
        </StorybookBrandContext>
      );
    },
  ],
} satisfies Preview;

export default preview;
