# Label and Link

Use `Label` to name a form control and `Link` for navigation. Both accept native
attributes, React refs, `className`, `style`, and an optional `visualStyle` override.

```tsx
import { Label, Link } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function ContactField() {
  return (
    <>
      <Label htmlFor="contact-email">Email address</Label>
      <input id="contact-email" type="email" />
      <Link href="/privacy">Privacy notice</Link>
    </>
  );
}
```

## Label

`Label` renders a native `<label>`. Match `htmlFor` to the control's unique
`id`, or place the control inside the label. Clicking a label uses the
browser's native control activation. Keep other interactive elements outside
the label.

## Link

`Link` renders a native `<a>` and requires `href`. It supports native targets,
download attributes, and modified clicks. Links with `target="_blank"` add
`noopener`, remove conflicting `opener` tokens, and preserve other relationship
tokens. Set `noreferrer` explicitly when the destination should receive no
referrer.

Links are underlined and keyboard focus uses the shared visible-focus treatment.
The native link role and Enter activation remain available in forced colors.
Use descriptive link text that identifies the destination.

## Themes

Both primitives use the provider's brand font. Label uses the semantic
foreground and Link uses the semantic focus color, with a system link color in
forced colors. Neubrutalism uses a heavier link underline. See all six visual
styles in light and dark in the
[Label and Link stories](../../packages/ui/src/label-and-link.stories.tsx).
