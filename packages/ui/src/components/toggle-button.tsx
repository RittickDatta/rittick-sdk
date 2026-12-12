import { useState } from "react";
import type { MouseEvent, ReactElement } from "react";
import { Button } from "./button.js";
import type { ButtonProps } from "./button.js";

export interface ToggleButtonProps extends Omit<ButtonProps, "aria-pressed"> {
  readonly pressed?: boolean;
  readonly defaultPressed?: boolean;
  readonly onPressedChange?: (pressed: boolean) => void;
}

export function ToggleButton({
  pressed,
  defaultPressed = false,
  onPressedChange,
  onClick,
  ...buttonProps
}: ToggleButtonProps): ReactElement {
  const [internalPressed, setInternalPressed] = useState(defaultPressed);
  const isPressed = pressed ?? internalPressed;

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (event.defaultPrevented) return;

    const nextPressed = !isPressed;
    if (pressed === undefined) setInternalPressed(nextPressed);
    onPressedChange?.(nextPressed);
  }

  return (
    <Button
      {...buttonProps}
      aria-pressed={isPressed}
      data-rittick-toggle-button=""
      onClick={handleClick}
    />
  );
}
