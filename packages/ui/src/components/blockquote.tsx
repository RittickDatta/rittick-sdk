import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface BlockquoteProps extends ComponentPropsWithRef<"blockquote"> {
  readonly visualStyle?: VisualStyle;
}

export function Blockquote({ visualStyle, style, ...elementProps }: BlockquoteProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <blockquote
      {...elementProps}
      {...scope}
      data-rittick-typography="blockquote"
      style={{ ...scope.style, ...style }}
    />
  );
}
