# SegmentedControl and RatingInput

Both controls use native radio groups. Give each group a visible legend and
load the compiled package stylesheet. Arrow keys navigate the choices and
select one, skipping disabled options.

```tsx
import { RatingInput, SegmentedControl } from "@rittick/ui";
import "@rittick/ui/styles.css";

<SegmentedControl
  legend="Project view"
  name="view"
  options={[
    { value: "list", label: "List" },
    { value: "grid", label: "Grid" },
  ]}
  defaultValue="list"
/>;

<RatingInput legend="Quality" name="quality" defaultValue={3} />;
```

SegmentedControl accepts distinct string option values. Each option can
be disabled individually. RatingInput offers integer ratings from one to
five. Use `getOptionLabel` to localize the accessible rating names.
A controlled rating of `0` leaves all choices unselected.

Use `defaultValue` for initial uncontrolled selection or `value` with
`onValueChange` for controlled selection. A name makes the selected value
available in FormData. Rating callbacks receive numbers and native
form submission serializes the rating as a string. Both support native
fieldset disabling and required selection.
