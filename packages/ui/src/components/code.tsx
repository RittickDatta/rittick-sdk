import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface CodeProps extends ComponentPropsWithRef<"code"> {
  readonly visualStyle?: VisualStyle;
}

export function Code({ visualStyle, style, ...elementProps }: CodeProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <code
      {...elementProps}
      {...scope}
      data-rittick-typography="code"
      style={{ ...scope.style, ...style }}
    />
  );
}
