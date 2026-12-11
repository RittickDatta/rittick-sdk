# Component documentation template

Copy the sections below for each component as it is implemented. Replace the placeholders
with details verified against the component, its public types, and its stories.

## Component name

Describe the component's purpose and when to use it. Identify any required parent or composed
children. Include the smallest working example using the package's public import and
`@rittick/ui/styles.css` when the component requires styling.

## API

| Prop       | Type       | Default        | Behavior                            |
| ---------- | ---------- | -------------- | ----------------------------------- |
| `propName` | `PropType` | Actual default | Describe the effect and any limits. |

List public values and types, supported variants and sizes, controlled and uncontrolled
behavior where applicable, and forwarded refs or native attributes. Link to the relevant
Storybook stories.

## Visual styles and themes

Show the same component and state for each of the six visual styles in light and dark mode.
Use `packages/ui/.storybook/visual-style-showcase.tsx` from a CSF story and pass an example
component to `renderExample`. A separate `ThemeProvider` sets each visual style. The
[reference story](../../packages/ui/src/visual-style-showcase.stories.tsx) demonstrates this
with illustrative surfaces. Replace the sample with the component under documentation.
Record style-specific differences, scoped token overrides, and any unsupported combinations.

## Accessibility and interaction

Document the accessible name and role, keyboard operation, focus behavior, and required labels
or descriptions. Describe default, disabled, loading, and error states where applicable.
Cover responsive behavior, reduced motion, forced colors, and relevant composition limits.
Link to the verification evidence for the claims made here.
