import { createElement } from "react";
import type { ComponentPropsWithRef, ReactElement } from "react";
import { useThemeScope } from "../theme/theme-scope.js";
import type { VisualStyle } from "../theme/theme-provider.js";

interface TextAppearanceProps {
  readonly size?: "sm" | "md" | "lg";
  readonly tone?: "default" | "muted";
  readonly visualStyle?: VisualStyle;
}

export type TextProps = TextAppearanceProps &
  (
    | ({ readonly as?: "p" } & ComponentPropsWithRef<"p">)
    | ({ readonly as: "span" } & ComponentPropsWithRef<"span">)
  );

export function Text({
  as = "p",
  size = "md",
  tone = "default",
  visualStyle,
  style,
  ...elementProps
}: TextProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return createElement(as, {
    ...elementProps,
    ...scope,
    "data-rittick-typography": "text",
    "data-rittick-size": size,
    "data-rittick-tone": tone,
    style: { ...scope.style, ...style },
  });
}
