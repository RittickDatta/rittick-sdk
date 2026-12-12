# Stack, HStack, and VStack

Use Stack to space children along one axis. Stack defaults to a column.
`HStack` fixes the direction to a row and `VStack` fixes it to a column.

```tsx
import { Button, Heading, HStack, VStack } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function Settings() {
  return (
    <VStack as="section" aria-label="Settings" padding="md">
      <Heading>Workspace settings</Heading>
      <HStack gap="sm" wrap>
        <Button>Save changes</Button>
        <Button variant="outline">Preview</Button>
      </HStack>
    </VStack>
  );
}
```

## API

| Prop                | Values                                                        | Default           |
| ------------------- | ------------------------------------------------------------- | ----------------- |
| `direction` (Stack) | `"row"` or `"column"`                                         | `"column"`        |
| `gap`               | `"none"` (0), `"sm"` (0.5rem), `"md"` (1rem), `"lg"` (1.5rem) | `"md"`            |
| `wrap`              | Boolean. Wrap children when the main axis is constrained.     | `false`           |
| `as`, `padding`     | Same as [Box](box-and-separator.md)                           | `"div"`, `"none"` |

All three forward the selected element's native attributes and React ref.
Use `className` or `style` for alignment and other custom layout choices.
The components use CSS gap and retain child order and native keyboard
navigation. Turn on wrapping for rows that must fit narrow containers.

The [Storybook examples](../../packages/ui/src/stack.stories.tsx) show
nested and wrapping stacks across all six styles in light and dark.

In Storybook, the Stack controls apply to the workspace example. `as`,
`padding`, and `gap` customize the outer stack. `direction` changes the team
member details, and `wrap` controls whether the action buttons wrap.
