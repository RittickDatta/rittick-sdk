# Spinner

Use `Spinner` for loading with an unknown duration. Import the compiled
`@rittick/ui/styles.css` stylesheet once in your app.

```tsx
import { Spinner } from "@rittick/ui";

<Spinner label="Loading search results" />;
```

Use `size="sm"`, `size="md"` (default), or `size="lg"` for 1, 1.5, or 2 rem.
The ring uses the resolved theme foreground, stays visible with reduced motion,
and uses the system text color in forced colors.

Supply a localized `label` to expose a named status. Omit it when the same loading
state is already conveyed by nearby text or a live region. Keep visible loading
text when the state needs to be understood with motion disabled. For dynamic
announcements, update the text of a persistent live region and use a decorative
spinner beside it.
