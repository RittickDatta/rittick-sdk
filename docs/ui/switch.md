# Switch

Use Switch for an on/off setting. Load the package stylesheet and give the
switch a stable visible label with [Label](label-and-link.md).

```tsx
import { Label, Switch } from "@rittick/ui";
import "@rittick/ui/styles.css";

<Label>
  <Switch name="emailAlerts" value="enabled" defaultChecked /> Email alerts
</Label>;
```

Switch uses a native checkbox with switch semantics. Space toggles the
focused control, and clicking the label also toggles it. Use `defaultChecked`
for uncontrolled state or `checked` and `onChange` for controlled state.
An enabled, checked switch participates in native form submission.

Native input attributes and the ref apply to the input. The `className` and
`style` props apply to the wrapper. The track uses the scoped theme colors,
a visible focus outline, and system colors in forced-colors mode. The thumb
position indicates the state in either text direction.

Try **Components → Switch** in Storybook for light and dark examples.
