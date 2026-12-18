import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface TextareaProps extends Omit<
  ComponentPropsWithRef<"textarea">,
  "children" | "dangerouslySetInnerHTML"
> {
  readonly visualStyle?: VisualStyle;
}

export function Textarea({ visualStyle, style, ...elementProps }: TextareaProps): ReactElement {
  const scope = useThemeScope(visualStyle);

  return (
    <textarea
      {...elementProps}
      {...scope}
      data-rittick-appearance="field"
      data-rittick-textarea=""
      data-rittick-focus=""
      data-rittick-motion=""
      data-rittick-target=""
      style={{ ...scope.style, ...style }}
    />
  );
}
