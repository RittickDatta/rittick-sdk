import type { ReactElement } from "react";
import { Input } from "./input.js";
import type { InputProps } from "./input.js";

export type NumberInputProps = Omit<InputProps, "type">;

export function NumberInput(props: NumberInputProps): ReactElement {
  return <Input {...props} type="number" />;
}
