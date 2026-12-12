# Icon and IconButton

Use `Icon` to render SVG artwork and `IconButton` for an action represented by an icon.

```tsx
import { Icon, IconButton } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function AddItem({ onAdd }: { onAdd: () => void }) {
  return (
    <IconButton
      aria-label="Add item"
      icon={
        <Icon>
          <path d="M12 5v14M5 12h14" />
        </Icon>
      }
      onClick={onAdd}
    />
  );
}
```

## Icon

Pass SVG elements such as paths as children. The default `viewBox` is
`"0 0 24 24"` and the default `size` is `"1em"`. Set `size` to a CSS length
or a number to set both dimensions. Native `width` and `height` take precedence.
The default stroke uses `currentColor`. Supply native SVG stroke or fill
attributes for different artwork. An SVG ref receives the root element.

Icons are decorative by default. Give a standalone meaningful icon a
`label` to expose it as a named image. Leave the icon decorative when nearby
text already communicates the meaning.

## IconButton

Supply `icon` with a decorative, noninteractive graphic and give the button a
descriptive `aria-label`. The icon is hidden from assistive technology so the
button exposes a single action name.

IconButton uses Button's native form behavior, keyboard operation, variants,
three sizes, visual styles and React ref. Its target is square. Loading replaces
the visible graphic with a busy indicator while preserving the action name
and target size. Disabled and loading states prevent native activation.

The [Storybook examples](../../packages/ui/src/icon-and-icon-button.stories.tsx)
show all six visual styles in light and dark.
