# InputGroup and NumberInput

`InputGroup` places optional content before and after a form control.
`NumberInput` is a themed native numeric input. Use them together or
independently. Import the package stylesheet once in your app.

```tsx
import { Field, InputGroup, NumberInput } from "@rittick/ui";
import "@rittick/ui/styles.css";

<Field label="Unit price" description="Enter a price in US dollars.">
  {(props) => (
    <InputGroup start={<span aria-hidden="true">USD</span>}>
      <NumberInput {...props} name="price" min={0} step={0.5} />
    </InputGroup>
  )}
</Field>;
```

## InputGroup

Pass the input as a child and any add-ons as `start` and `end`. The layout
uses the surrounding text direction, so these positions reverse in RTL.
Add-on buttons and other controls keep their native roles and tab order.
Name interactive add-ons independently and provide `aria-label` or
`aria-labelledby` on the group when its relationship merits a group name.
Label the input itself through [Field](field.md) or a connected native label.
The group forwards native div props and a ref.

## NumberInput

NumberInput accepts the [Input props](input.md) other than `type`. Native
`min`, `max`, and `step` control stepping and constraint validation. Use
`step="any"` when arbitrary decimal values are allowed. Arrow keys use
the browser's numeric stepping behavior. Spinner presentation varies by
browser and platform.

For a controlled input, keep the editable string from `event.currentTarget.value`
so the field can be empty. Read `valueAsNumber` when a numeric result is needed,
and handle an empty field, which yields `NaN`. Native form submission serializes
the value as a string.

Try **Components → InputGroup and NumberInput** in Storybook for light and
dark examples.
