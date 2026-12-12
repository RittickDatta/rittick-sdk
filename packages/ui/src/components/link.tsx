import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface LinkProps extends ComponentPropsWithRef<"a"> {
  readonly href: string;
  readonly visualStyle?: VisualStyle;
}

function newTabRel(rel = ""): string {
  const tokens = rel.match(/[^\t\n\f\r ]+/gu) ?? [];
  const safeTokens = tokens.filter((token) => token.toLowerCase() !== "opener");
  if (!safeTokens.some((token) => token.toLowerCase() === "noopener")) {
    safeTokens.push("noopener");
  }
  return safeTokens.join(" ");
}

export function Link({
  visualStyle,
  style,
  rel,
  target,
  ...elementProps
}: LinkProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <a
      {...elementProps}
      {...scope}
      data-rittick-typography="link"
      data-rittick-focus=""
      style={{ ...scope.style, ...style }}
      target={target}
      rel={target?.toLowerCase() === "_blank" ? newTabRel(rel) : rel}
    />
  );
}
