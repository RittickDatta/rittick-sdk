# Toast and Toaster

Mount a `Toaster` in the theme scope for your notifications and render each
`Toast` below it in the React tree. A toaster renders a labeled notification
viewport in the document body or in its `container`. Pass `null` while a custom
container is unavailable. Toasts inherit their React theme at the declaration
site even when the viewport lives elsewhere in the document.

```tsx
import { Toast, ToastClose, ToastDescription, Toaster, ToastTitle } from "@rittick/ui";
import "@rittick/ui/styles.css";

<Toaster>
  <Toast variant="success" open={saved} onOpenChange={setSaved}>
    <ToastTitle>Preferences saved</ToastTitle>
    <ToastDescription>Your changes are up to date.</ToastDescription>
    <ToastClose>Dismiss</ToastClose>
  </Toast>
</Toaster>;
```

- Use `defaultOpen` for uncontrolled state. Render a distinct keyed toast per
  notification to show several at once.
- Toasts announce politely by default. Use `type="foreground"` for a notification
  triggered by a user's action. Use clear text to convey status alongside color.
- The default timeout is 5 seconds. Set `duration` on the toaster or on a toast
  in milliseconds. Use `Infinity` for persistent feedback and include a
  dismissal control. Keep essential actions available elsewhere in the UI.
- F8 moves focus to the viewport and Escape dismisses the focused toast.
  Set a custom shortcut and localized viewport label through `viewportProps`.
  Radix pauses the timeout during pointer or keyboard interaction and when the
  window loses focus.
- `ToastAction` runs an optional action and dismisses the toast. Provide
  `altText` that tells assistive-technology users how to perform that action.
- Set `variant` to `info`, `success`, `warning`, or `danger`. Use
  `visualStyle` for a per-toast override.
