import type { ComponentPropsWithRef, ReactElement } from "react";

export interface ButtonGroupProps extends Omit<ComponentPropsWithRef<"div">, "role"> {
  readonly orientation?: "horizontal" | "vertical";
}

export function ButtonGroup({
  orientation = "horizontal",
  ...elementProps
}: ButtonGroupProps): ReactElement {
  return <div {...elementProps} role="group" data-rittick-button-group={orientation} />;
}
