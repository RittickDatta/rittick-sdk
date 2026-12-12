# Box and Separator

Use `Box` for a basic layout wrapper and `Separator` for a thematic break
or a decorative divider.

```tsx
import { Box, Separator, Text } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function StorageSummary() {
  return (
    <Box as="section" aria-label="Storage summary" padding="md">
      <Text>Storage</Text>
      <Separator />
      <Box style={{ display: "flex", gap: "0.5rem" }}>
        <Text as="span">5 GB used</Text>
        <Separator orientation="vertical" decorative />
        <Text as="span">10 GB total</Text>
      </Box>
    </Box>
  );
}
```

## Box

`as` defaults to `"div"` and also supports `"section"`, `"article"`, `"aside"`,
`"header"`, `"footer"`, `"main"`, and `"nav"`. The selected element retains
its native semantics, attributes, and React ref type. Set `padding` to
`"none"` (default), `"sm"` (0.5rem), `"md"` (1rem), or `"lg"` (1.5rem).
Use `className` and `style` to control layout beyond the padding presets.

## Separator

Separator renders a native `hr` with the theme's semantic border color.
It defaults to horizontal. Use `orientation="vertical"` alongside
content in a flex row. The vertical rule stretches to adjacent content
and exposes vertical orientation to assistive technology.

Use `decorative` to hide a purely visual rule from assistive technology.
Separators have no keyboard interaction and forward native attributes, a ref,
`className`, and `style`.

The [Storybook examples](../../packages/ui/src/box-and-separator.stories.tsx)
show both orientations across all six styles in light and dark.
