# Dialog

Use Dialog for a modal interaction that temporarily takes focus away from the
page. Provide a visible title and at least one keyboard-accessible close action.

```tsx
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@rittick/ui";
import "@rittick/ui/styles.css";

<Dialog>
  <DialogTrigger asChild>
    <Button>Review changes</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogTitle>Review changes</DialogTitle>
    <DialogDescription>Your updates are ready to submit.</DialogDescription>
    <DialogClose asChild>
      <Button>Done</Button>
    </DialogClose>
  </DialogContent>
</Dialog>;
```

Use `defaultOpen` for uncontrolled state or `open` with `onOpenChange` for
controlled state. Tab and Shift+Tab stay inside the modal. Escape, a backdrop
click, or a close action dismisses it and returns focus to the trigger.
For a dialog opened programmatically without a trigger, use
`onCloseAutoFocus` to move focus to a meaningful control.

The panel mounts after hydration and inherits the nearest theme. Set
`visualStyle` on DialogContent to override the panel's visual style. Set
`container` to portal into a mounted element in the same document, or pass
`null` while the host is unavailable. The default host is the document body.
