import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export type AlertTone = "info" | "success" | "warning" | "danger";

export type AlertProps = ComponentPropsWithRef<"div"> & {
  readonly tone?: AlertTone;
  readonly visualStyle?: VisualStyle;
};

export function Alert({ tone = "info", visualStyle, style, ...props }: AlertProps): ReactElement {
  const scope = useThemeScope(visualStyle);

  return (
    <div
      {...props}
      {...scope}
      data-rittick-alert={tone}
      data-rittick-appearance="surface"
      style={{ ...scope.style, ...style }}
    />
  );
}
