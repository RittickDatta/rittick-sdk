import { createContext } from "react";
import type { ReactElement } from "react";
import { Fieldset } from "./fieldset.js";
import type { FieldsetProps } from "./fieldset.js";
import { VStack } from "./stack.js";

export const CheckboxGroupNameContext = createContext<string | undefined>(undefined);

export type CheckboxGroupProps = FieldsetProps;

export function CheckboxGroup({
  name,
  children,
  ...elementProps
}: CheckboxGroupProps): ReactElement {
  return (
    <Fieldset {...elementProps} name={name}>
      <CheckboxGroupNameContext value={name}>
        <VStack gap="sm">{children}</VStack>
      </CheckboxGroupNameContext>
    </Fieldset>
  );
}
