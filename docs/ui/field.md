# Field and Fieldset

Use `Field` to connect a native control to its label, supporting text, and
validation error. Use `Fieldset` to group related fields under a native legend.

```tsx
import { Field, Fieldset } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function ContactFields({ emailError }: { emailError: string }) {
  return (
    <Fieldset legend="Contact details">
      <Field label="Email address" description="Use your work email." error={emailError} required>
        {(controlProps) => (
          <input {...controlProps} name="email" type="email" autoComplete="email" />
        )}
      </Field>
    </Fieldset>
  );
}
```

## Field

Pass a visible `label` and render one labelable control through the child
function. Spread the supplied props on that control for native label
activation, accessible descriptions, and required and disabled behavior.
The field wrapper accepts native div props and a ref. Use `controlId` to
choose the control ID. The wrapper's `id` identifies the wrapper, and Field
generates an ID for the control when `controlId` is omitted.

`description` and `error` take text. A nonempty error adds
`aria-invalid="true"` and joins the supporting description through
`aria-describedby`. Clearing the error removes the error markup and
association. Required fields also get a visible required indicator.
Keep validation timing, values, change handlers, and form submission in the
caller. For custom controls, apply equivalent native or ARIA semantics to
the interactive element.

## Fieldset

`legend` supplies the group's accessible name. Fieldset forwards native
fieldset props and its ref. Use `disabled` to disable the enclosed controls
through native fieldset behavior.

Try **Components → Field and Fieldset** in Storybook to compare light and dark
styles and toggle validation and disabled states.
