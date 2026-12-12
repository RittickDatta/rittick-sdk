import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface ButtonProps extends Omit<
  ComponentPropsWithRef<"button">,
  "dangerouslySetInnerHTML"
> {
  readonly variant?: "solid" | "outline";
  readonly size?: "sm" | "md" | "lg";
  readonly loading?: boolean;
  readonly visualStyle?: VisualStyle;
}

export function Button({
  variant = "solid",
  size = "md",
  loading = false,
  visualStyle,
  type = "button",
  disabled,
  children,
  style,
  "aria-busy": ariaBusy,
  ...elementProps
}: ButtonProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <button
      {...elementProps}
      {...scope}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading ? true : ariaBusy}
      data-rittick-appearance="control"
      data-rittick-button=""
      data-rittick-variant={variant}
      data-rittick-size={size}
      data-rittick-focus=""
      data-rittick-motion=""
      data-rittick-target=""
      style={{ ...scope.style, ...style }}
    >
      {children}
      {loading && (
        <span aria-hidden="true" data-rittick-button-loading="">
          …
        </span>
      )}
    </button>
  );
}
