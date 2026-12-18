# Atomic primitives and visual styles

Use the public exports from `@rittick/ui` and load the compiled stylesheet once
in your app. `ThemeProvider` supplies color, typography, and visual-style
preferences to the components in its React subtree.

```tsx
import { Button, ThemeProvider } from "@rittick/ui";
import "@rittick/ui/styles.css";

export function SaveButton() {
  return (
    <ThemeProvider visualStyle="glassmorphism" colorMode="system">
      <Button>Save changes</Button>
    </ThemeProvider>
  );
}
```

## Component reference

| Use                                        | Public components                                                                 | Guide                                                             |
| ------------------------------------------ | --------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Body text and headings                     | `Text`, `Heading`                                                                 | [Typography](typography.md)                                       |
| Native labels and navigation               | `Label`, `Link`                                                                   | [Label and Link](label-and-link.md)                               |
| Code, keys, and quotations                 | `Code`, `Kbd`, `Blockquote`                                                       | [Code, Kbd, and Blockquote](code-kbd-blockquote.md)               |
| Form and UI actions                        | `Button`                                                                          | [Button](button.md)                                               |
| SVG artwork and icon-only actions          | `Icon`, `IconButton`                                                              | [Icon and IconButton](icon-and-icon-button.md)                    |
| Grouped actions and pressed state          | `ButtonGroup`, `ToggleButton`                                                     | [ButtonGroup and ToggleButton](button-group-and-toggle-button.md) |
| Semantic wrappers and dividers             | `Box`, `Separator`                                                                | [Box and Separator](box-and-separator.md)                         |
| Row and column spacing                     | `Stack`, `HStack`, `VStack`                                                       | [Stack, HStack, and VStack](stack.md)                             |
| Track layout and alignment                 | `Flex`, `Grid`                                                                    | [Flex and Grid](flex-and-grid.md)                                 |
| Width, gutters, and spacing                | `Container`, `Spacer`                                                             | [Container and Spacer](container-and-spacer.md)                   |
| A composed content surface                 | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter` | [Card](card.md)                                                   |
| People and overflow counts                 | `Avatar`, `AvatarGroup`                                                           | [Avatar and AvatarGroup](avatar.md)                               |
| Reserved media space and responsive images | `AspectRatio`, `Image`                                                            | [AspectRatio and Image](media.md)                                 |
| A constrained scrolling viewport           | `ScrollArea`                                                                      | [ScrollArea](scroll-area.md)                                      |

## Visual styles

Style and color mode are independent. Each style supports light and dark
palettes. Set `colorMode="system"` to follow OS preferences. A nested
`ThemeProvider` can set a style for its subtree, and components that accept a
`visualStyle` prop can override that inherited style. Claymorphism is the
default. Use `brand` on the provider to customize brand values such as primary
and accent colors and font families.

| Style         | `visualStyle`   | Surface and control treatment                                    |
| ------------- | --------------- | ---------------------------------------------------------------- |
| Claymorphism  | `claymorphism`  | Rounded corners, a tinted fill, and soft outer and inset shadows |
| Neumorphism   | `neumorphism`   | Background-colored fill with opposing light and dark shadows     |
| Skeuomorphism | `skeuomorphism` | Gradient texture and an inset highlight                          |
| Glassmorphism | `glassmorphism` | Translucent surfaces and backdrop blur                           |
| Cyberpunk     | `cyberpunk`     | Square corners, accent borders, and glow                         |
| Neubrutalism  | `neubrutalism`  | Thick foreground borders and hard offset shadows                 |

Cards, avatars, and action buttons show the surface and control treatments.
Some typography has style-specific details. Layout primitives retain their
layout behavior across styles. Images use the supplied artwork, and
ScrollArea uses browser-native scrollbars.

## Examples and verification

Run `npm run storybook` and open **Development → Atomic Primitives → Light**
or **Dark** to compare the same composition in every style. The component
guides document props, accessible names, and interaction details.

- `npm run test:coverage` exercises unit and server-rendering behavior.
- `npm run test:visual` runs the Storybook browser tests. The atomic gallery
  verifies native semantics, theme inheritance, keyboard toggle isolation, and
  reflow at 320 CSS pixels. It compares light and dark screenshots against the
  platform baselines. The separate style showcase covers brand overrides,
  interaction states, forced colors, and reduced motion.
- `npm run check:consumer` verifies the installed tarball and its compiled CSS
  in a standalone React app.
