# Code, Kbd, and Blockquote

Use `Code` for code fragments, `Kbd` for input a reader should enter, and
`Blockquote` for a longer quotation.

```tsx
import { Blockquote, Code, Kbd, Text } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function TestInstructions() {
  return (
    <>
      <Text>
        Run <Code>npm test</Code> and press <Kbd>Enter</Kbd>.
      </Text>
      <Blockquote cite="/testing-guide">
        <Text>Run the tests before submitting changes.</Text>
      </Blockquote>
    </>
  );
}
```

## API and composition

| Component    | Native element | Usage                                              |
| ------------ | -------------- | -------------------------------------------------- |
| `Code`       | `<code>`       | Inline code or the contents of a native `<pre>`.   |
| `Kbd`        | `<kbd>`        | Keyboard keys, key chords, or other input.         |
| `Blockquote` | `<blockquote>` | Quoted content with an optional native `cite` URL. |

Each accepts native attributes, children, a React ref, `className`, `style`,
and an optional `visualStyle` override. When readers need a visible attribution,
place it next to the quotation. The native `cite` attribute stores the source URL.

## Theme and accessibility

Code and Kbd use the theme's monospace font. Blockquote uses the body font and
a border at the inline start, so it follows the text direction. Neubrutalism
uses a heavier, square keycap border. Cyberpunk uses a double quotation border.
All three retain native semantics and use semantic text colors. Inline code
wraps in narrow layouts. A native `<pre>` controls whitespace for preformatted
code.

The [Storybook examples](../../packages/ui/src/code-kbd-blockquote.stories.tsx)
show all six visual styles in light and dark modes.
