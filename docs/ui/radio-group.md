# RadioGroup

Use `RadioGroup` and `RadioGroupItem` to choose a single value from a set.
Give the group a visible `legend` and connect each item to its own
[Label](label-and-link.md). Load the package stylesheet once.

```tsx
import { Label, RadioGroup, RadioGroupItem } from "@rittick/ui";
import "@rittick/ui/styles.css";

<RadioGroup legend="Delivery method" name="delivery" defaultValue="standard" required>
  <Label>
    <RadioGroupItem value="standard" /> Standard delivery
  </Label>
  <Label>
    <RadioGroupItem value="express" /> Express delivery
  </Label>
</RadioGroup>;
```

Use `defaultValue` for an initial uncontrolled selection, or pass `value`
with `onValueChange` for controlled selection. Give each option a distinct
string `value`. Supply a distinct group `name` within the form to read the
selected value from FormData. If omitted, the group generates a name so
separate groups remain independent. Set `required` on the group to require
a selection. Use `disabled` on the group or on individual options.

The radios keep native keyboard behavior. Tab reaches the group, and the
arrow keys move and select within it, skipping disabled options. Clicking
a label selects its option. Item refs point to native inputs and the group
ref points to its fieldset. Native radio appearance uses the scoped theme's
accent and focus colors.

Try **Components → RadioGroup** in Storybook to compare the six styles in
light and dark modes.
