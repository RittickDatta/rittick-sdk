import type { ComponentPropsWithRef, CSSProperties, ReactElement } from "react";

export interface AspectRatioProps extends ComponentPropsWithRef<"div"> {
  readonly ratio?: number;
}

export function AspectRatio({ ratio = 1, style, ...elementProps }: AspectRatioProps): ReactElement {
  const aspectRatio = Number.isFinite(ratio) && ratio > 0 ? ratio : 1;
  const ratioStyle = { "--rittick-aspect-ratio": aspectRatio, ...style } as CSSProperties;

  return <div {...elementProps} data-rittick-aspect-ratio="" style={ratioStyle} />;
}
