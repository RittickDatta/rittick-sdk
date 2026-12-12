import type { ComponentPropsWithRef, ReactElement } from "react";
import { useThemeScope } from "../theme/theme-scope.js";

export interface SeparatorProps extends Omit<
  ComponentPropsWithRef<"hr">,
  "aria-hidden" | "aria-orientation" | "children" | "dangerouslySetInnerHTML" | "role"
> {
  readonly orientation?: "horizontal" | "vertical";
  readonly decorative?: boolean;
}

export function Separator({
  orientation = "horizontal",
  decorative = false,
  style,
  ...elementProps
}: SeparatorProps): ReactElement {
  const scope = useThemeScope();
  return (
    <hr
      {...elementProps}
      {...scope}
      data-rittick-separator={orientation}
      aria-hidden={decorative ? true : undefined}
      aria-orientation={!decorative && orientation === "vertical" ? "vertical" : undefined}
      style={{ ...scope.style, ...style }}
    />
  );
}
