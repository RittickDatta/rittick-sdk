import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface KbdProps extends ComponentPropsWithRef<"kbd"> {
  readonly visualStyle?: VisualStyle;
}

export function Kbd({ visualStyle, style, ...elementProps }: KbdProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <kbd
      {...elementProps}
      {...scope}
      data-rittick-typography="kbd"
      style={{ ...scope.style, ...style }}
    />
  );
}
