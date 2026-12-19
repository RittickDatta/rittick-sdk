# Alert

Import `Alert` from `@rittick/ui` and load `@rittick/ui/styles.css` with the
rest of the UI styles.

```tsx
<Alert tone="warning">
  <strong>Session expiring soon.</strong> Save your draft before signing out.
</Alert>
```

Choose `info` (default), `success`, `warning`, or `danger`. Write the
message so its meaning is clear without the accent color. Alert inherits the
nearest theme and accepts the usual `visualStyle` override and div props.

Alerts render without a live role by default. For updates that should be
announced, mount the region before inserting or changing its message. Set
`role="status"` for polite updates or `role="alert"` for urgent updates.
The tone and announcement behavior can be chosen independently.
