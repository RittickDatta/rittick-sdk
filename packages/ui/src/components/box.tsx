import { createElement } from "react";
import type { ComponentPropsWithRef, ReactElement } from "react";

export type BoxElement =
  "div" | "section" | "article" | "aside" | "header" | "footer" | "main" | "nav";

export type BoxProps<Element extends BoxElement = "div"> = {
  readonly as?: Element;
  readonly padding?: "none" | "sm" | "md" | "lg";
} & Omit<ComponentPropsWithRef<NoInfer<Element>>, "as" | "padding">;

export function Box<Element extends BoxElement = "div">({
  as,
  padding = "none",
  ...elementProps
}: BoxProps<Element>): ReactElement {
  return createElement(as ?? "div", {
    ...elementProps,
    "data-rittick-box": "",
    "data-rittick-padding": padding,
  });
}
