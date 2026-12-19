# Feedback and overlay integration

Open **Examples → Feedback and Overlay** in Storybook. **Save Draft** shows
the success path. **Retry Save** simulates a failed first attempt in dark mode.
Use the visual style control to try the same flow with any of the six styles.

- Open **Review draft** and use the arrow keys to switch between Summary and
  Visibility. Cancel or press Escape to return focus to the trigger.
- Choose **Save draft** to close the dialog and start a simulated save. A status
  region announces the pending state. The review trigger stays focusable while
  the save runs, so the dialog can restore focus to it.
- A failed save leaves an inline alert with retry instructions. Reopen the
  dialog and save again. A successful save opens a dismissible toast and
  leaves the last save result visible after the toast clears.

The [Storybook source](../../packages/ui/src/feedback-and-overlay.stories.tsx)
uses the public component APIs. In a consumer app, import the components from
`@rittick/ui` and load `@rittick/ui/styles.css`. Replace the simulated timer with
the app's save operation and keep the toaster mounted outside the dialog so
notifications can remain available after the dialog closes.
