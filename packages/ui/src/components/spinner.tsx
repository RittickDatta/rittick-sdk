import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export type SpinnerSize = "sm" | "md" | "lg";

export type SpinnerProps = Omit<
  ComponentPropsWithRef<"span">,
  "children" | "dangerouslySetInnerHTML" | "role" | "aria-hidden" | "aria-label"
> & {
  readonly label?: string;
  readonly size?: SpinnerSize;
  readonly visualStyle?: VisualStyle;
};

export function Spinner({
  label,
  size = "md",
  visualStyle,
  style,
  ...props
}: SpinnerProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  const accessibleLabel = label?.trim() || undefined;

  return (
    <span
      {...props}
      {...scope}
      role={accessibleLabel ? "status" : undefined}
      aria-label={accessibleLabel}
      aria-hidden={accessibleLabel ? undefined : true}
      data-rittick-spinner={size}
      data-rittick-motion=""
      style={{ ...scope.style, ...style }}
    />
  );
}
