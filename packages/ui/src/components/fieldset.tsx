import type { ComponentPropsWithRef, ReactElement, ReactNode } from "react";

export interface FieldsetProps extends ComponentPropsWithRef<"fieldset"> {
  readonly legend: ReactNode;
}

export function Fieldset({ legend, children, ...elementProps }: FieldsetProps): ReactElement {
  return (
    <fieldset {...elementProps} data-rittick-fieldset="">
      <legend>{legend}</legend>
      {children}
    </fieldset>
  );
}
