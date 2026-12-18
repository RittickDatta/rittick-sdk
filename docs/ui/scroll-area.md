# ScrollArea

```tsx
import { ScrollArea } from "@rittick/ui";
import "@rittick/ui/styles.css";

<ScrollArea aria-label="Recent activity" style={{ maxBlockSize: "12rem" }}>
  <ul>
    {events.map((event) => (
      <li key={event.id}>{event.description}</li>
    ))}
  </ul>
</ScrollArea>;
```

The viewport accepts native div props and a ref. Constrain its size through
your layout or styles so overflowing content can scroll. The default axis
is vertical (`"y"`). Use `"x"` for horizontal overflow or `"both"` when the
content requires two-dimensional scrolling.

The viewport is in the tab order by default and uses native browser scrolling
with the keyboard, pointer, and touch. Use `aria-label` or `aria-labelledby`
to give a meaningful scroll region an accessible name. Browser and OS settings
control the appearance and visibility of scrollbars.

Try **Components → ScrollArea** in Storybook to change the scroll axis.
