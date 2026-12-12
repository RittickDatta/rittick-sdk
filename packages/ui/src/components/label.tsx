import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface LabelProps extends ComponentPropsWithRef<"label"> {
  readonly visualStyle?: VisualStyle;
}

export function Label({ visualStyle, style, ...elementProps }: LabelProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <label
      {...elementProps}
      {...scope}
      data-rittick-typography="label"
      style={{ ...scope.style, ...style }}
    />
  );
}
