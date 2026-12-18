# Combobox and MultiSelect

Use `Combobox` when users need to filter a fixed list and choose one option.
Use `MultiSelect` when they need to choose several visible options. Connect
each control with [Field](field.md) or a native label and load the compiled stylesheet.

```tsx
import { Combobox, Field, MultiSelect } from "@rittick/ui";
import "@rittick/ui/styles.css";

const languages = [
  { value: "en", label: "English" },
  { value: "es", label: "Spanish" },
];

<Field label="Preferred language" required>
  {(props) => <Combobox {...props} name="language" options={languages} />}
</Field>;

<Field label="Additional languages">
  {(props) => (
    <MultiSelect {...props} name="additionalLanguages" defaultValue={["en"]}>
      {languages.map((language) => (
        <option key={language.value} value={language.value}>
          {language.label}
        </option>
      ))}
    </MultiSelect>
  )}
</Field>;
```

Combobox options require unique string values. Type to filter by label,
use the arrow keys and Enter to choose an enabled option, and use Escape
to discard the draft. The form submits the selected value. Use
`defaultValue` for an initial selection or `value` with `onValueChange`
to control it.

For forms with a reset action, reset a controlled Combobox's `value` in
the form's reset handler. MultiSelect follows native form reset behavior.

MultiSelect is a native multiple-selection listbox. It accepts options,
optgroups, and array values. The selection gestures follow the browser
and platform. Use `FormData.getAll(name)` to read the selected values.
