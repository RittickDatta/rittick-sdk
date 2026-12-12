import type { ComponentPropsWithRef, ReactElement } from "react";
import { useThemeScope } from "../theme/theme-scope.js";
import type { VisualStyle } from "../theme/theme-provider.js";

export interface HeadingProps extends ComponentPropsWithRef<"h2"> {
  readonly as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  readonly size?: "sm" | "md" | "lg";
  readonly tone?: "default" | "muted";
  readonly visualStyle?: VisualStyle;
}

export function Heading({
  as: Element = "h2",
  size = "md",
  tone = "default",
  visualStyle,
  style,
  ...elementProps
}: HeadingProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <Element
      {...elementProps}
      {...scope}
      data-rittick-typography="heading"
      data-rittick-size={size}
      data-rittick-tone={tone}
      style={{ ...scope.style, ...style }}
    />
  );
}
