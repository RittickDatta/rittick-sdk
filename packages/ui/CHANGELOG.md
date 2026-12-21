# @rittick/ui

## 0.1.2

### Patch Changes

- [UI-053A](https://github.com/RittickDatta/rittick-sdk/pull/63) refined all six visual styles in light and dark modes. Cards, buttons, form controls and overlays now use distinct materials, borders, shadows and interactive feedback.
- Switching `visualStyle` or color mode can change the default primary and accent colors. Explicit colors still take precedence, including in nested themes. To retain the previous shared colors, pass `brand={{ primary: "#4f46e5", accent: "#7c3aed" }}` to `ThemeProvider`.
- The public API, dependencies and stylesheet import remain unchanged.

## 0.1.1

### Patch Changes

- 924ee67: Bring the repository’s getting-started guide to npm, including all six visual styles, common components, and a React profile form example.

## 0.1.0

- Initial release candidate for the React 19 UI package. Includes accessible
  primitives, form controls, feedback and overlays, and six visual styles
  across light and dark themes.
- Distributes ESM, TypeScript declarations, and opt-in compiled CSS.
