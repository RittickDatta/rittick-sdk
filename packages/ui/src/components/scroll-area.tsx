import type { ComponentPropsWithRef, ReactElement } from "react";

export interface ScrollAreaProps extends ComponentPropsWithRef<"div"> {
  readonly axis?: "x" | "y" | "both";
}

export function ScrollArea({
  axis = "y",
  tabIndex = 0,
  role,
  ...elementProps
}: ScrollAreaProps): ReactElement {
  const isNamed = elementProps["aria-label"] || elementProps["aria-labelledby"];

  return (
    <div
      {...elementProps}
      role={role ?? (isNamed ? "region" : undefined)}
      tabIndex={tabIndex}
      data-rittick-scroll-area={axis}
      data-rittick-focus=""
    />
  );
}
