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
  The example also remounts the tag editor on form reset to clear its uncommitted
  text, which is local to the editor.

See the [working Storybook example](../../packages/ui/src/form-integration.stories.tsx).
The example dependencies are installed for development. Applications using this
pattern install React Hook Form, Zod, and `@hookform/resolvers` themselves.

## Form release checks

The **Light** and **Dark** stories render independently editable forms for all
six styles. Run the checks from the workspace root.

```sh
npm run test:coverage
npm run test:visual
npm run test:visual -- scripts/visual/form-integration.spec.mjs --grep "form behavior" --browser=all
npm run check:package
npm run check:consumer
```

The Chromium suite compares Windows screenshots of the validation state and
checks focus visibility with forced colors and reduced motion. Review any
screenshot diff before updating a baseline. Use the packed consumer to verify
the public form controls and compiled CSS against a clean install.

This is the form milestone. Publication follows UI-053 and requires the full
[runtime and packed-artifact gates](../adr/ADR-009-runtime-builds-publishing.md)
and [release evidence](../adr/ADR-010-testing-security-release-gates.md) for the
exact release candidate, including browser, accessibility, SSR and hydration,
compatibility, and security checks.
