# PasswordInput

`PasswordInput` pairs a masked native input with a Show password button.
Use [Field](field.md) to provide a visible label, help text, and validation
messages. Load the compiled stylesheet once in your app.

```tsx
import { Field, PasswordInput } from "@rittick/ui";
import "@rittick/ui/styles.css";

<Field label="New password" required>
  {(controlProps) => (
    <PasswordInput {...controlProps} name="password" autoComplete="new-password" />
  )}
</Field>;
```

The input starts masked. The button changes the input type and keeps the
existing value and native input element. It follows the input in the tab order
and operates with Enter or Space. Use `disabled` to disable both controls.
`readOnly` applies to the input and allows the visibility button to operate.

PasswordInput accepts [Input props](input.md) other than `type`.
Native attributes, values, events, `className`, `style`, and the ref apply to
the input. The visual-style override applies to both controls. Autocomplete
defaults to `current-password`. Set `autoComplete="new-password"` for a new
password or password reset field.

Try **Components → PasswordInput** in Storybook to compare all six styles
in light and dark modes.
