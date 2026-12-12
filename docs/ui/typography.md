# Text and Heading

Use `Heading` for section headings and `Text` for paragraphs or inline copy. Both
use the theme's body font and semantic foreground colors.

```tsx
import { Heading, Text } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function ProfileSettings() {
  return (
    <section>
      <Heading as="h2" size="lg">
        Profile settings
      </Heading>
      <Text>Manage your name and email address.</Text>
      <Text as="span" size="sm" tone="muted">
        Changes take effect immediately.
      </Text>
    </section>
  );
}
```

## API

| Prop          | Text                                                   | Heading                                             |
| ------------- | ------------------------------------------------------ | --------------------------------------------------- |
| `as`          | `"p"` (default) or `"span"`                            | `"h1"` through `"h6"`, defaults to `"h2"`           |
| `size`        | `"sm"` (0.875rem), `"md"` (1rem), or `"lg"` (1.125rem) | `"sm"` (1.25rem), `"md"` (1.5rem), or `"lg"` (2rem) |
| `tone`        | `"default"` or `"muted"`                               | `"default"` or `"muted"`                            |
| `visualStyle` | Optional component style override                      | Optional component style override                   |

Size defaults to `"md"` and tone to `"default"`. Both components accept children,
native attributes, refs, `className`, and `style`. By default they resolve brand, mode,
and visual style from the nearest theme provider.

## Themes and accessibility

Choose the heading level using the page outline, then adjust its appearance using
`size`. Use the inline `Text` tag when composing inside a paragraph. Native tags
supply semantics without extra roles or focus targets.

Cyberpunk headings use wider letter spacing. Neubrutalism headings use heavier
weight. The six styles share the same semantic color roles and consumer brand
font. Both components wrap long words and allow the browser to apply forced
colors. Storybook's **Components → Typography** compares all six styles in light
and dark. See the [Typography stories](../../packages/ui/src/typography.stories.tsx).
