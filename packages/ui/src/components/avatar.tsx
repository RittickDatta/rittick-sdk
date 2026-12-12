import { useState } from "react";
import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export interface AvatarProps extends Omit<
  ComponentPropsWithRef<"span">,
  "aria-hidden" | "aria-label" | "aria-labelledby" | "children" | "dangerouslySetInnerHTML" | "role"
> {
  readonly name: string;
  readonly src?: string;
  readonly fallback?: string;
  readonly size?: "sm" | "md" | "lg";
  readonly decorative?: boolean;
  readonly visualStyle?: VisualStyle;
}

function AvatarImage({ src }: { readonly src: string }): ReactElement {
  const [loaded, setLoaded] = useState(false);
  return (
    <img
      ref={(image) => {
        if (image?.complete) setLoaded(image.naturalWidth > 0);
      }}
      src={src}
      alt=""
      data-rittick-avatar-image={loaded ? "loaded" : "pending"}
      onLoad={() => setLoaded(true)}
      onError={() => setLoaded(false)}
    />
  );
}

export function Avatar({
  name,
  src,
  fallback,
  size = "md",
  decorative = false,
  visualStyle,
  style,
  ...elementProps
}: AvatarProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  const initials = name
    .trim()
    .split(/\s+/u)
    .slice(0, 2)
    .map((part) => Array.from(part)[0] ?? "")
    .join("")
    .toUpperCase();

  return (
    <span
      {...elementProps}
      {...scope}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : name}
      aria-hidden={decorative ? true : undefined}
      data-rittick-avatar={size}
      data-rittick-appearance="surface"
      style={{ ...scope.style, ...style }}
    >
      <span aria-hidden="true">{fallback ?? (initials || "?")}</span>
      {src && <AvatarImage key={src} src={src} />}
    </span>
  );
}
