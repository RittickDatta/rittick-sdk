# Rittick SDK workspace

This npm workspace contains the `@rittick/ui` package. Its ESM build, tests, and
Storybook catalog are available for development. The root exports theme tools
and the [atomic UI primitives](docs/ui/atomic-primitives.md). The `@rittick/auth` package is planned.

## Bootstrap

```bash
npm ci
npm run check:workspace
```

Use Node 22.13 or later on the Node 22 line, or Node 24. The workspace declares npm 10.9.2.
Run `npm test` for UI tests and `npm run storybook` for the local catalog.

In the Storybook toolbar, use **Primary** and **Accent** to preview a
custom brand palette across stories. Choose **Reset brand** to restore
each story's original colors. Open **Development → Atomic Primitives**
to compare the same composition across all six visual styles.

Open the **Palette** tab in the Storybook addon panel to edit **Background**,
**Surface**, **Foreground**, and **Border** independently for light and dark
stories. Each palette can be reset separately.

In a consumer with a CSS-aware bundler, import the compiled stylesheet once:

```ts
import "@rittick/ui/styles.css";
```

Add `data-rittick-theme` to an element to opt into the scoped base styles. The stylesheet is
precompiled, so the consumer needs no Tailwind build setup.

Run `npm run check:consumer` to build and test the packed library in a standalone React app.
Use `npm run check:consumer -- --install-browser` to install Playwright Chromium for this check,
or set `RITTICK_BROWSER_CHANNEL=msedge` to use an installed Edge browser.

See the [UI release runbook](docs/ui/release.md) for candidate verification and publication.

See the [UI package conventions](ARCHITECTURE.md#ui-package-conventions--ui-007) for source layout,
public exports, and visual styles. Follow roadmap status in [PROGRESS.md](PROGRESS.md).
