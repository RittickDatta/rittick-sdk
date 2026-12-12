import type { ComponentPropsWithRef, ReactElement } from "react";

export interface IconProps extends Omit<
  ComponentPropsWithRef<"svg">,
  "aria-hidden" | "aria-label" | "aria-labelledby" | "focusable" | "role" | "tabIndex"
> {
  readonly label?: string;
  readonly size?: number | string;
}

export function Icon({
  label,
  size = "1em",
  width = size,
  height = size,
  viewBox = "0 0 24 24",
  ...elementProps
}: IconProps): ReactElement {
  const accessibleName = label?.trim() || undefined;
  return (
    <svg
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...elementProps}
      width={width}
      height={height}
      viewBox={viewBox}
      role={accessibleName ? "img" : undefined}
      aria-label={accessibleName}
      aria-hidden={accessibleName ? undefined : true}
      focusable="false"
    />
  );
}
