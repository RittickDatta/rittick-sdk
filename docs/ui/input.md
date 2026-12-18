# Input

`Input` is a themed native input. Pair it with [Field](field.md) to connect
its label, help, and error, or use [Label](label-and-link.md) with matching
`htmlFor` and `id`.

```tsx
import { Field, Input } from "@rittick/ui";
import "@rittick/ui/styles.css";

<Field label="Email address" description="Use your work email." required>
  {(controlProps) => <Input {...controlProps} name="email" type="email" autoComplete="email" />}
</Field>;
```

Input accepts native attributes such as `type`, `name`, `autoComplete`, `size`,
`required`, `disabled`, and `readOnly`. The default type is `text`. React refs
receive the native input element. Use `defaultValue` for an uncontrolled value
or `value` and `onChange` for a controlled value. Keep the label visible even
when supplying a placeholder.

Input inherits the active visual style and color mode. Use `visualStyle` to
override the style on one input. When an enabled input has `aria-invalid="true"`,
the shared field style uses a dashed border and the theme's error color.
Supply the error text through Field or connect it with `aria-describedby`.
Input retains native form submission, keyboard behavior, and constraint
validation.

Try **Components → Input** in Storybook for light and dark comparisons and
interactive read-only and disabled states.
