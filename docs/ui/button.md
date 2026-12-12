# Button

Use `Button` for actions. It renders a native button and accepts native attributes,
children, a React ref, `className`, and `style`.

```tsx
import { Button } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function FormActions({ saving }: { saving: boolean }) {
  return (
    <>
      <Button type="submit" loading={saving}>
        Save changes
      </Button>
      <Button type="reset" variant="outline">
        Reset
      </Button>
    </>
  );
}
```

## API

| Prop          | Values                            | Default                     |
| ------------- | --------------------------------- | --------------------------- |
| `type`        | `"button"`, `"submit"`, `"reset"` | `"button"`                  |
| `variant`     | `"solid"`, `"outline"`            | `"solid"`                   |
| `size`        | `"sm"`, `"md"`, `"lg"`            | `"md"`                      |
| `disabled`    | Boolean                           | `false`                     |
| `loading`     | Boolean                           | `false`                     |
| `visualStyle` | Any supported visual style        | Inherited from the provider |

## Behavior and themes

Enabled buttons use native pointer, Enter, and Space activation. Choose
`type="submit"` or `type="reset"` explicitly for form actions. Disabled and
loading buttons use the native disabled state and are removed from sequential
keyboard navigation. Loading also sets `aria-busy` and shows an ellipsis
while preserving the accessible button name. Provide an accessible name
when the button has no visible text.

Button uses the shared style recipes, brand font, semantic colors, visible
keyboard focus, and a 24 CSS pixel minimum target. Button labels stay plain on hover. It follows the existing
reduced-motion and forced-colors treatments. The
[Button stories](../../packages/ui/src/button.stories.tsx) show all six styles
in light and dark modes.
