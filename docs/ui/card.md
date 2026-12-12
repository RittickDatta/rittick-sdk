# Card

Use Card to group related content on a themed surface. Its parts can be used
in any combination.

```tsx
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@rittick/ui";
import "@rittick/ui/styles.css";

export function WorkspaceCard() {
  return (
    <Card as="article" aria-labelledby="workspace-title">
      <CardHeader>
        <CardTitle id="workspace-title">Workspace plan</CardTitle>
        <CardDescription>Team subscription</CardDescription>
      </CardHeader>
      <CardContent>8 seats in use</CardContent>
      <CardFooter>
        <Button>Manage</Button>
      </CardFooter>
    </Card>
  );
}
```

| Part              | Behavior                                                                                             |
| ----------------- | ---------------------------------------------------------------------------------------------------- |
| `Card`            | A themed surface with vertical spacing. Defaults to a div and supports Box's native element choices. |
| `CardHeader`      | Stacks the supplied header content.                                                                  |
| `CardTitle`       | A small heading by default. Use `as` to choose the correct heading level.                            |
| `CardDescription` | Small, muted text by default.                                                                        |
| `CardContent`     | A layout wrapper for body content.                                                                   |
| `CardFooter`      | A horizontal, wrapping layout for actions or supplemental content.                                   |

All parts forward native attributes and refs. Use the root `visualStyle`
prop to override the surface recipe. Descendant components resolve their
own styles from their provider or their explicit overrides. For an article
or named region, use a native element and link its accessible name to the
title with `aria-labelledby`.

The [Storybook examples](../../packages/ui/src/card.stories.tsx) show all six
styles in light and dark. Controls change the title, description, and footer visibility.
