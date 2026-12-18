import { useId, useState } from "react";
import type { ReactElement } from "react";
import { Button } from "./button.js";
import { Input } from "./input.js";
import type { InputProps } from "./input.js";

export type PasswordInputProps = Omit<InputProps, "type">;

export function PasswordInput({
  id,
  autoComplete = "current-password",
  disabled,
  visualStyle,
  ...inputProps
}: PasswordInputProps): ReactElement {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const [visible, setVisible] = useState(false);
  const appearance = visualStyle ? { visualStyle } : {};

  return (
    <div data-rittick-password-input="">
      <Input
        {...inputProps}
        {...appearance}
        id={inputId}
        type={visible ? "text" : "password"}
        autoComplete={autoComplete}
        disabled={disabled}
      />
      <Button
        {...appearance}
        type="button"
        size="sm"
        variant="outline"
        aria-controls={inputId}
        disabled={disabled}
        onClick={() => setVisible((current) => !current)}
      >
        {visible ? "Hide password" : "Show password"}
      </Button>
    </div>
  );
}
