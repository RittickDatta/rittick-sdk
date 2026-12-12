# Container and Spacer

Use `Container` to center content within a maximum width and add responsive
page gutters. Use `Spacer` for a fixed amount of space or to absorb free
space along a flex layout's main axis.

```tsx
import { Button, Container, Flex, Heading, Spacer } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function Settings() {
  return (
    <Container as="section" aria-label="Settings" maxWidth="md">
      <Heading>Workspace settings</Heading>
      <Spacer size="1rem" />
      <Flex>
        <Button variant="outline">Cancel</Button>
        <Spacer />
        <Button>Save changes</Button>
      </Flex>
    </Container>
  );
}
```

## Container

Container shares Box's native element choices, attributes, and refs.
`maxWidth` accepts `"sm"` (40rem), `"md"` (48rem), `"lg"` (64rem, default),
`"xl"` (80rem), or `"full"` (no maximum). The container fills available inline
space up to the chosen maximum and centers itself within its parent.

Gutters default to 1rem per side, increase to 1.5rem at 40rem, and increase
to 2rem at 64rem. See the responsive breakpoints in the stylesheet. Set
`gutters={false}` to remove the built-in padding. Use `className` or
`style` for custom layout.

## Spacer

Omit `size` for a flexible spacer inside Flex or Stack. Give `size` a number
in pixels or a CSS length for fixed space. `axis` applies to fixed space and
defaults to `"block"`. Use `axis="inline"` for fixed space in a row. The
spacer is decorative, exposes no focus target, and forwards a div ref.

The [Storybook examples](../../packages/ui/src/container-and-spacer.stories.tsx)
show responsive gutters and both spacer behaviors in light and dark.
