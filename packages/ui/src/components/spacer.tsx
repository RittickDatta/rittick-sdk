import type { ComponentPropsWithRef, ReactElement } from "react";

export interface SpacerProps extends Omit<
  ComponentPropsWithRef<"div">,
  "aria-hidden" | "children" | "dangerouslySetInnerHTML" | "role" | "tabIndex"
> {
  readonly size?: number | string;
  readonly axis?: "inline" | "block";
}

export function Spacer({
  size,
  axis = "block",
  style,
  ...elementProps
}: SpacerProps): ReactElement {
  return (
    <div
      {...elementProps}
      aria-hidden="true"
      data-rittick-spacer={size === undefined ? "flexible" : "fixed"}
      style={{ [axis === "inline" ? "inlineSize" : "blockSize"]: size, ...style }}
    />
  );
}
