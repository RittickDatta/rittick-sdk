# Select

Use Select for a single choice from a fixed list. Load the compiled
stylesheet and give the control a visible label using Field or Label.

```tsx
import { Field, Select } from "@rittick/ui";
import "@rittick/ui/styles.css";

<Field label="Delivery" required>
  {(props) => (
    <Select {...props} name="delivery" defaultValue="">
      <option value="" disabled>
        Choose a method
      </option>
      <option value="standard">Standard</option>
      <option value="express">Express</option>
    </Select>
  )}
</Field>;
```

Pass native `option` and `optgroup` children. Use `defaultValue` for an
initial uncontrolled value or `value` with `onChange` for controlled state.
The ref points to the native select. Native keyboard interaction, disabled
options, validation, and form submission follow browser behavior.
The closed control uses the theme's field styles. The open menu follows
browser and OS rendering. Try **Components → Select** in Storybook.
