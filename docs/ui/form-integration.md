# React Hook Form and Zod

Open **Examples → Form integration** in Storybook for a project form that uses
React Hook Form with `zodResolver`. The Zod schema validates required values
and trims the project name before submission.

- Use `register` with `Input` to forward the field's name, ref, and handlers.
- Use `Controller` with `TagInput`. Pass `field.value` to `tags`, `field.onChange`
  to `onTagsChange`, and forward `field.ref` and `field.onBlur` for focus and
  touched-state tracking.
- Pass validation messages to `Field` and spread its control props onto the
  input. This associates the label, help text, and error with the control.
- Set `noValidate` when the schema should own validation messages. Use
  `handleSubmit` for the parsed result and `reset` for registered values and errors.

See the [working Storybook example](../../packages/ui/src/form-integration.stories.tsx).
The example dependencies are installed for development. Applications using this
pattern install React Hook Form, Zod, and `@hookform/resolvers` themselves.
