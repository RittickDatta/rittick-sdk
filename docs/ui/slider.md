# Slider and RangeSlider

Use `Slider` for a numeric setting and `RangeSlider` for a lower and upper
bound. Load the compiled stylesheet and give each control a visible label.

```tsx
import { Field, RangeSlider, Slider } from "@rittick/ui";
import "@rittick/ui/styles.css";

<Field label="Volume">
  {(props) => <Slider {...props} name="volume" min={0} max={10} defaultValue={5} />}
</Field>;

<RangeSlider
  legend="Price range"
  lowerLabel="From"
  upperLabel="To"
  lowerName="minimum"
  upperName="maximum"
  min={0}
  max={100}
  defaultValue={[10, 80]}
/>;
```

Slider uses a native range input and accepts native input props, including
`min`, `max`, `step`, and `ref`. Its track and thumb follow the browser's
native appearance with the theme's accent color.

RangeSlider provides separate, labeled lower and upper tracks. Each
track's native keyboard and pointer bounds prevent it from crossing the
other. Set `value` with `onValueChange` for controlled values or use
`defaultValue` for an initial pair. Set `lowerName` and `upperName` to
submit the bounds. To reset the pair from a form reset action, use
controlled values and restore them in the form's reset handler.
