# Textarea and SearchInput

`Textarea` is a themed native multiline control. `SearchInput` is a themed
native search control. Both take the corresponding native attributes and
events, forward refs to the native element, and accept `visualStyle` overrides.
Import the package stylesheet once, then pair them with [Field](field.md)
or [Label](label-and-link.md) for accessible naming.

```tsx
import { Button, Field, SearchInput, Textarea } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function ProjectTools() {
  return (
    <>
      <form aria-label="Project search" action="/projects">
        <Field label="Search projects">
          {(props) => <SearchInput {...props} name="query" placeholder="Project name" />}
        </Field>
        <Button type="submit">Search</Button>
      </form>
      <Field label="Project notes" description="Summarize the latest changes.">
        {(props) => <Textarea {...props} name="notes" rows={4} maxLength={500} />}
      </Field>
    </>
  );
}
```

Textarea uses native multiline editing and vertical resize by default.
Set `rows` for the initial height, and use CSS to override resize if the
layout requires it. Use `defaultValue` for uncontrolled input or `value`
and `onChange` for controlled input.

SearchInput renders `type="search"`, which exposes native searchbox
semantics. Enter can submit the enclosing form. Browser and OS settings
control any native clear affordance. The caller handles submissions and
search results. SearchInput accepts the [Input props](input.md) other than
`type`, including controlled or uncontrolled values.

Try **Components → Textarea and SearchInput** in Storybook to compare all
six visual styles in light and dark modes.
