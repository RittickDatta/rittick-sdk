import type { ComponentPropsWithRef, ReactElement, ReactNode } from "react";

export interface InputGroupProps extends ComponentPropsWithRef<"div"> {
  readonly start?: ReactNode;
  readonly end?: ReactNode;
}

export function InputGroup({
  start,
  end,
  children,
  role,
  ...elementProps
}: InputGroupProps): ReactElement {
  const isNamed = elementProps["aria-label"] || elementProps["aria-labelledby"];

  return (
    <div
      {...elementProps}
      role={role ?? (isNamed ? "group" : undefined)}
      data-rittick-input-group=""
    >
      <div data-rittick-input-group-slot="start">{start}</div>
      <div data-rittick-input-group-slot="control">{children}</div>
      <div data-rittick-input-group-slot="end">{end}</div>
    </div>
  );
}
