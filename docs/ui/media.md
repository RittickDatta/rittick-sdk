# AspectRatio and Image

Import the package stylesheet once in your application.

```tsx
import { AspectRatio, Image } from "@rittick/ui";
import "@rittick/ui/styles.css";

<AspectRatio ratio={16 / 9} style={{ maxWidth: 800 }}>
  <Image
    alt="A trail along a mountain lake"
    src="/lake-800.jpg"
    srcSet="/lake-400.jpg 400w, /lake-800.jpg 800w"
    sizes="(max-width: 800px) 100vw, 800px"
    width={800}
    height={450}
    loading="lazy"
  />
</AspectRatio>;
```

`AspectRatio` takes a positive, finite width-to-height ratio. The default and
fallback are `1`. It reserves space at the containing block's width and clips
overflow. A direct `Image` child fills the frame with `cover` by default.
Use `fit="contain"` to show the whole image within the frame.

A standalone `Image` shrinks with its container and preserves its intrinsic
proportions by default. Use native `srcSet` and `sizes` for source selection,
and supply intrinsic `width` and `height` to reserve space before loading.
Choose `loading="lazy"` where appropriate. Use descriptive alternative text
for informative images and `alt=""` for decorative images.

Both components accept native element props and refs. See **Components →
AspectRatio and Image** in Storybook for live ratio and fit controls.
