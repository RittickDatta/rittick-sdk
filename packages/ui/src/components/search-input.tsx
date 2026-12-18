import type { ReactElement } from "react";
import { Input } from "./input.js";
import type { InputProps } from "./input.js";

export type SearchInputProps = Omit<InputProps, "type">;

export function SearchInput(props: SearchInputProps): ReactElement {
  return <Input {...props} type="search" />;
}
