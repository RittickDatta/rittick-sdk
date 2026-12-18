import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface SwitchProps extends Omit<
  ComponentPropsWithRef<"input">,
  "aria-checked" | "children" | "dangerouslySetInnerHTML" | "role" | "type"
> {
  readonly visualStyle?: VisualStyle;
}

export function Switch({
  visualStyle,
  style,
  className,
  ...inputProps
}: SwitchProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <span
      {...scope}
      data-rittick-switch=""
      className={className}
      style={{ ...scope.style, ...style }}
    >
      <input {...inputProps} type="checkbox" role="switch" data-rittick-switch-input="" />
      <span aria-hidden="true" data-rittick-switch-track="">
        <span data-rittick-switch-thumb="" />
      </span>
    </span>
  );
}
