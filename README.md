# Rittick SDK workspace

This npm workspace contains the private `@rittick/ui` package. Its ESM build, tests, and
Storybook catalog are available for development. The root exports `ThemeProvider`, `useTheme`,
and `useVisualStyle`. The UI component library and `@rittick/auth` package remain planned.

## Bootstrap

```bash
npm ci
npm run check:workspace
```

Use Node 22.13 or later on the Node 22 line, or Node 24. The workspace declares npm 10.9.2.
Run `npm test` for UI tests and `npm run storybook` for the local catalog.

In a consumer with a CSS-aware bundler, import the compiled stylesheet once:

```ts
import "@rittick/ui/styles.css";
```

Add `data-rittick-theme` to an element to opt into the scoped base styles. The stylesheet is
precompiled, so the consumer needs no Tailwind build setup.

Run `npm run check:consumer` to build and test the packed library in a standalone React app.
Use `npm run check:consumer -- --install-browser` to install Playwright Chromium for this check,
or set `RITTICK_BROWSER_CHANNEL=msedge` to use an installed Edge browser.

See the [UI package conventions](ARCHITECTURE.md#ui-package-conventions--ui-007) for source layout,
public exports, and visual styles. Follow roadmap status in [PROGRESS.md](PROGRESS.md).
