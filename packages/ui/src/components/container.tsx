import type { ReactElement } from "react";
import { Box } from "./box.js";
import type { BoxElement, BoxProps } from "./box.js";

const maxWidths = { sm: "40rem", md: "48rem", lg: "64rem", xl: "80rem", full: "none" } as const;

export type ContainerProps<Element extends BoxElement = "div"> = Omit<
  BoxProps<Element>,
  "padding"
> & {
  readonly maxWidth?: keyof typeof maxWidths;
  readonly gutters?: boolean;
};

export function Container<Element extends BoxElement = "div">({
  maxWidth = "lg",
  gutters = true,
  style,
  ...boxProps
}: ContainerProps<Element>): ReactElement {
  return (
    <Box<Element>
      {...(boxProps as BoxProps<Element>)}
      data-rittick-container-frame=""
      data-rittick-container={gutters ? "" : undefined}
      style={{ maxInlineSize: maxWidths[maxWidth], ...style }}
    />
  );
}
