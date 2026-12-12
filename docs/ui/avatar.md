# Avatar and AvatarGroup

Import both components from `@rittick/ui` and load `@rittick/ui/styles.css` once.

```tsx
import { Avatar, AvatarGroup } from "@rittick/ui";
import "@rittick/ui/styles.css";

<AvatarGroup aria-label="Contributors" max={2}>
  <Avatar name="Ada Lovelace" src="/portraits/ada.jpg" />
  <Avatar name="Grace Hopper" />
  <Avatar name="Katherine Johnson" />
</AvatarGroup>;
```

`Avatar` uses the person's name as its accessible label. It shows initials or
the supplied `fallback` text while the optional image loads and if it fails.
Use `decorative` when adjacent text already identifies the person. The
`size` options are `sm`, `md`, and `lg`, with `md` as the default. Avatars
inherit the active visual style and support a local `visualStyle` override.

`AvatarGroup` wraps its members as space narrows. Pass each member as an
individual child. A non-negative integer `max` limits the visible members in
child order, with a `+N` indicator that announces how many people are hidden.
Omitting `max` shows every member. Give the group an accessible label when it
has a meaningful collective name.
