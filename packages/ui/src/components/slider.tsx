import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface SliderProps extends Omit<
  ComponentPropsWithRef<"input">,
  "type" | "children" | "dangerouslySetInnerHTML"
> {
  readonly visualStyle?: VisualStyle;
}

export function Slider({ visualStyle, style, ...inputProps }: SliderProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <input
      {...inputProps}
      {...scope}
      type="range"
      data-rittick-slider=""
      data-rittick-focus=""
      data-rittick-target=""
      style={{ ...scope.style, ...style }}
    />
  );
}
