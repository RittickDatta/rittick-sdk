import { Children } from "react";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { Avatar } from "./avatar.js";

export interface AvatarGroupProps extends Omit<
  ComponentPropsWithRef<"div">,
  "dangerouslySetInnerHTML" | "role"
> {
  readonly max?: number;
}

export function AvatarGroup({ max, children, ...elementProps }: AvatarGroupProps): ReactElement {
  // Preserve React's child keys when limiting the visible members.
  // eslint-disable-next-line @eslint-react/no-children-to-array
  const avatars = Children.toArray(children);
  const limit = max !== undefined && Number.isSafeInteger(max) && max >= 0 ? max : avatars.length;
  const overflow = Math.max(0, avatars.length - limit);

  return (
    <div {...elementProps} role="group" data-rittick-avatar-group="">
      {avatars.slice(0, limit)}
      {overflow > 0 && (
        <Avatar
          name={`${overflow} more ${overflow === 1 ? "person" : "people"}`}
          fallback={`+${overflow}`}
        />
      )}
    </div>
  );
}
