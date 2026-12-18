import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface InputProps extends Omit<
  ComponentPropsWithRef<"input">,
  "children" | "dangerouslySetInnerHTML"
> {
  readonly visualStyle?: VisualStyle;
}

export function Input({
  type = "text",
  visualStyle,
  style,
  ...elementProps
}: InputProps): ReactElement {
  const scope = useThemeScope(visualStyle);

  return (
    <input
      {...elementProps}
      {...scope}
      type={type}
      data-rittick-appearance="field"
      data-rittick-input=""
      data-rittick-focus=""
      data-rittick-motion=""
      data-rittick-target=""
      style={{ ...scope.style, ...style }}
    />
  );
}
