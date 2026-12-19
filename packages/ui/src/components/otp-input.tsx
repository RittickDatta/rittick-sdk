import { useState } from "react";
import type { ReactElement } from "react";
import { Input } from "./input.js";
import type { InputProps } from "./input.js";

export interface OTPInputProps extends Omit<
  InputProps,
  | "type"
  | "inputMode"
  | "maxLength"
  | "minLength"
  | "pattern"
  | "value"
  | "defaultValue"
  | "onChange"
> {
  readonly length?: number;
  readonly value?: string;
  readonly defaultValue?: string;
  readonly onValueChange?: (value: string) => void;
}

function digits(value: string, length: number): string {
  return value.replace(/[^0-9]/gu, "").slice(0, length);
}

export function OTPInput({
  length = 6,
  value,
  defaultValue = "",
  onValueChange,
  autoComplete = "one-time-code",
  ...inputProps
}: OTPInputProps): ReactElement {
  const codeLength = Number.isSafeInteger(length) && length > 0 ? length : 6;
  const [stored, setStored] = useState(() => digits(defaultValue, codeLength));

  return (
    <Input
      {...inputProps}
      type="text"
      inputMode="numeric"
      autoComplete={autoComplete}
      pattern={`[0-9]{${codeLength}}`}
      value={digits(value ?? stored, codeLength)}
      onChange={(event) => {
        const next = digits(event.currentTarget.value, codeLength);
        if (value === undefined) setStored(next);
        onValueChange?.(next);
      }}
    />
  );
}
