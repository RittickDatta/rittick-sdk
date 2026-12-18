import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface MultiSelectProps extends Omit<
  ComponentPropsWithRef<"select">,
  "multiple" | "value" | "defaultValue"
> {
  readonly value?: readonly string[] | undefined;
  readonly defaultValue?: readonly string[] | undefined;
  readonly visualStyle?: VisualStyle;
}

export function MultiSelect({
  visualStyle,
  style,
  size = 4,
  ...elementProps
}: MultiSelectProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <select
      {...elementProps}
      {...scope}
      multiple
      size={size}
      data-rittick-appearance="field"
      data-rittick-select=""
      data-rittick-focus=""
      data-rittick-motion=""
      data-rittick-target=""
      style={{ ...scope.style, ...style }}
    />
  );
}
