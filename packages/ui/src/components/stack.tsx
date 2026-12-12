import type { ReactElement } from "react";
import { Box } from "./box.js";
import type { BoxElement, BoxProps } from "./box.js";

export type LayoutGap = "none" | "sm" | "md" | "lg";

type StackLayoutProps<Element extends BoxElement> = BoxProps<Element> & {
  readonly gap?: LayoutGap;
  readonly wrap?: boolean;
};

export type StackProps<Element extends BoxElement = "div"> = StackLayoutProps<Element> & {
  readonly direction?: "row" | "column";
};

export type HStackProps<Element extends BoxElement = "div"> = StackLayoutProps<Element>;
export type VStackProps<Element extends BoxElement = "div"> = StackLayoutProps<Element>;

export function Stack<Element extends BoxElement = "div">({
  direction = "column",
  gap = "md",
  wrap = false,
  ...boxProps
}: StackProps<Element>): ReactElement {
  return (
    <Box<Element>
      {...(boxProps as BoxProps<Element>)}
      data-rittick-stack={direction}
      data-rittick-gap={gap}
      data-rittick-wrap={wrap ? "" : undefined}
    />
  );
}

export function HStack<Element extends BoxElement = "div">(
  props: HStackProps<Element>,
): ReactElement {
  return <Stack<Element> {...props} direction="row" />;
}

export function VStack<Element extends BoxElement = "div">(
  props: VStackProps<Element>,
): ReactElement {
  return <Stack<Element> {...props} direction="column" />;
}
