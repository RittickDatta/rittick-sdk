# Flex and Grid

Use `Flex` for one-dimensional layout with alignment controls. Use `Grid`
to arrange items in tracks.

```tsx
import { Flex, Grid, Heading, Text } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function ProjectSummary() {
  return (
    <Flex as="section" direction="column" gap="md" aria-label="Project summary">
      <Heading>Project status</Heading>
      <Grid columns="repeat(auto-fit, minmax(min(100%, 8rem), 1fr))" gap="sm">
        <Text>12 open</Text>
        <Text>24 completed</Text>
      </Grid>
    </Flex>
  );
}
```

## Shared props

Both components support the same `as`, `padding`, native attributes, and refs
as [Box](box-and-separator.md). The `gap` presets are `"none"` (default),
`"sm"` (0.5rem), `"md"` (1rem), and `"lg"` (1.5rem). Use `className`
or `style` to customize layout. Inline styles take precedence over the
corresponding alignment or track prop.

## Flex

`direction` is `"row"` by default and also accepts `"column"`. Set `wrap`
to allow children to continue on another line. `align` sets CSS
`align-items`, and `justify` sets CSS `justify-content`.

## Grid

Set `columns` to a positive integer for equal tracks or a CSS
`grid-template-columns` value for custom or responsive tracks. Grid defaults
to one column, which is also the fallback for invalid numeric counts.
`rows` accepts CSS `grid-template-rows`. `align` and `justify` set
`align-items` and `justify-items`.

The [Storybook examples](../../packages/ui/src/flex-and-grid.stories.tsx)
show both components in light and dark across all six visual styles.

In the Storybook Controls panel, **Flex direction** rearranges the heading and
Details button. Set **Grid columns** to **one** to stack the metric cards.
