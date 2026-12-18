import type { ComponentPropsWithRef, ReactElement } from "react";

export interface ImageProps extends ComponentPropsWithRef<"img"> {
  readonly alt: string;
  readonly fit?: "contain" | "cover" | "fill" | "none" | "scale-down";
}

export function Image({ alt, fit, ...elementProps }: ImageProps): ReactElement {
  return <img {...elementProps} alt={alt} data-rittick-image="" data-rittick-image-fit={fit} />;
}
