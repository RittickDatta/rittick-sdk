# Checkbox and CheckboxGroup

Use `Checkbox` for a single choice. Use `CheckboxGroup` to give related
choices a shared legend and, optionally, a shared form name. Load the
compiled package stylesheet once.

```tsx
import { Checkbox, CheckboxGroup, Label } from "@rittick/ui";
import "@rittick/ui/styles.css";

<CheckboxGroup legend="Notifications" name="notifications">
  <Label>
    <Checkbox value="releases" defaultChecked /> Release updates
  </Label>
  <Label>
    <Checkbox value="maintenance" /> Maintenance alerts
  </Label>
</CheckboxGroup>;
```

## Checkbox

Give each checkbox a visible label. Wrap it in [Label](label-and-link.md),
or connect the label and input with `htmlFor` and `id`. Use `defaultChecked`
for uncontrolled state or `checked` with `onChange` for controlled state.
The ref receives the native checkbox. Space toggles a focused checkbox.
The checkbox uses the theme's primary color and follows native browser
rendering, including forced-colors behavior.

Set `indeterminate` to display a mixed state for a partially selected set
of options. In an `onChange` handler, update the selection and recompute
`indeterminate` from that selection. The native `checked` state determines
form participation, including when the checkbox looks mixed.

## CheckboxGroup

The group composes [Fieldset](field.md). Its `legend` names the group and
`disabled` disables its controls through the native fieldset. When the group
has a `name`, enclosed checkboxes inherit it unless they specify their own.
Read selected values with `FormData.getAll(name)`. The group leaves
selection state with the individual controls or their caller.

Try **Components → Checkbox and CheckboxGroup** in Storybook to compare
mixed, checked, unchecked, and disabled states in light and dark modes.
