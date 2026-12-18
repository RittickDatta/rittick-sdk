import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface SelectProps extends Omit<
  ComponentPropsWithRef<"select">,
  "multiple" | "size" | "value" | "defaultValue"
> {
  readonly value?: string | number | undefined;
  readonly defaultValue?: string | number | undefined;
  readonly visualStyle?: VisualStyle;
}

export function Select({ visualStyle, style, ...elementProps }: SelectProps): ReactElement {
  const scope = useThemeScope(visualStyle);

  return (
    <select
      {...elementProps}
      {...scope}
      multiple={false}
      data-rittick-appearance="field"
      data-rittick-select=""
      data-rittick-focus=""
      data-rittick-motion=""
      data-rittick-target=""
      style={{ ...scope.style, ...style }}
    />
  );
}
