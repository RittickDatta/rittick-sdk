import type { CSSProperties, ReactElement } from "react";
import { Box } from "./box.js";
import type { BoxElement, BoxProps } from "./box.js";
import type { LayoutGap } from "./stack.js";

export type GridProps<Element extends BoxElement = "div"> = Omit<BoxProps<Element>, "align"> & {
  readonly columns?: number | string;
  readonly rows?: CSSProperties["gridTemplateRows"];
  readonly gap?: LayoutGap;
  readonly align?: CSSProperties["alignItems"];
  readonly justify?: CSSProperties["justifyItems"];
};

export function Grid<Element extends BoxElement = "div">({
  columns,
  rows,
  gap = "none",
  align,
  justify,
  style,
  ...boxProps
}: GridProps<Element>): ReactElement {
  const templateColumns =
    typeof columns === "number"
      ? Number.isSafeInteger(columns) && columns > 0
        ? `repeat(${columns}, minmax(0, 1fr))`
        : undefined
      : columns;

  return (
    <Box<Element>
      {...(boxProps as BoxProps<Element>)}
      data-rittick-grid=""
      data-rittick-gap={gap}
      style={{
        gridTemplateColumns: templateColumns,
        gridTemplateRows: rows,
        alignItems: align,
        justifyItems: justify,
        ...style,
      }}
    />
  );
}
