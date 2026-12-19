# OTPInput and TagInput

Load the package stylesheet and use [Field](field.md) to give each input
a visible label and supporting text.

```tsx
import { Field, OTPInput, TagInput } from "@rittick/ui";
import "@rittick/ui/styles.css";

<Field label="Verification code" required>
  {(props) => <OTPInput {...props} name="code" length={6} />}
</Field>;

<Field label="Project tags">
  {(props) => <TagInput {...props} name="tags" defaultTags={["Docs"]} />}
</Field>;
```

OTPInput uses one text input to support typing, paste, browser autocomplete,
and leading zeros. It removes characters outside ASCII digits and limits
the value to `length`, which defaults to six. Use string `value` and
`onValueChange` for controlled use, or `defaultValue` for an initial code.
The component collects the code for the caller to verify.

TagInput adds trimmed, case-sensitive unique tags on Enter. Backspace
removes the last tag when the draft is empty, and each tag has a named
remove button. The draft stays separate from committed tags. Use `tags`
and `onTagsChange` for controlled state, or `defaultTags` initially.
Named tags submit as repeated values readable with `FormData.getAll(name)`.
For a form reset, restore controlled state in the form's reset handler.
