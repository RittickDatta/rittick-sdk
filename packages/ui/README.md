# @rittick/ui

React 19 UI primitives, forms and overlays with light and dark themes and six
visual styles. Supports Node.js 22 and 24 and TypeScript 5.8+ within major version 5.

```sh
npm install @rittick/ui react@19 react-dom@19
```

```tsx
import { Button, ThemeProvider } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function App() {
  return (
    <ThemeProvider colorMode="light">
      <Button>Continue</Button>
    </ThemeProvider>
  );
}
```

Import the precompiled stylesheet once from your app's CSS-aware entry point.
The package supports ESM consumers and React server rendering and hydration.
See the [UI documentation](https://github.com/RittickDatta/rittick-sdk/tree/main/docs/ui)
for component APIs, accessibility and themed portals.
