# ButtonGroup and ToggleButton

Use `ButtonGroup` to lay out and name related actions. Use `ToggleButton` for
an action that stays pressed or unpressed, such as an independent filter.

```tsx
import { useState } from "react";
import { ButtonGroup, ToggleButton } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function InboxFilters() {
  const [unread, setUnread] = useState(true);

  return (
    <ButtonGroup aria-label="Inbox filters">
      <ToggleButton pressed={unread} onPressedChange={setUnread}>
        Unread
      </ToggleButton>
      <ToggleButton defaultPressed={false} variant="outline">
        Starred
      </ToggleButton>
    </ButtonGroup>
  );
}
```

## ButtonGroup

The group renders a `div` with `role="group"` and accepts native div
attributes, children, and a React ref. Give it a name with `aria-label` or
`aria-labelledby` when the relationship matters to users of assistive technology.

`orientation` is `"horizontal"` by default and wraps when space is narrow.
Use `"vertical"` for a column. Each enabled button remains in the native
Tab order, and each toggle keeps its own state.

## ToggleButton

ToggleButton accepts Button's variants, sizes, loading and disabled states, refs,
and theme overrides. Set `defaultPressed` for an uncontrolled initial value
or pass a boolean `pressed` and update it through `onPressedChange` for
controlled use. Keep the control mode stable for the life of the component.

Click, Space, and Enter use native button activation. A caller's `onClick`
can cancel the toggle with `event.preventDefault()`. Disabled and loading
buttons suppress activation. Keep the label stable as the pressed value
changes so assistive technology can announce the action and its state.

The pressed treatment uses visible border and fill changes, with a dashed
border in forced colors. The
[Storybook examples](../../packages/ui/src/button-group-and-toggle-button.stories.tsx)
show both orientations across all six styles in light and dark modes.
