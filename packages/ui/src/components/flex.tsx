import type { CSSProperties, ReactElement } from "react";
import type { BoxElement } from "./box.js";
import { Stack } from "./stack.js";
import type { StackProps } from "./stack.js";

export type FlexProps<Element extends BoxElement = "div"> = Omit<
  StackProps<Element>,
  "align" | "justify"
> & {
  readonly align?: CSSProperties["alignItems"];
  readonly justify?: CSSProperties["justifyContent"];
};

export function Flex<Element extends BoxElement = "div">({
  direction = "row",
  gap = "none",
  align,
  justify,
  style,
  ...stackProps
}: FlexProps<Element>): ReactElement {
  return (
    <Stack<Element>
      {...(stackProps as StackProps<Element>)}
      direction={direction}
      gap={gap}
      style={{ alignItems: align, justifyContent: justify, ...style }}
    />
  );
}
