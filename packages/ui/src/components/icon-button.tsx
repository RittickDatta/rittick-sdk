import type { ReactElement } from "react";
import { Button } from "./button.js";
import type { ButtonProps } from "./button.js";

export interface IconButtonProps extends Omit<ButtonProps, "children" | "aria-label"> {
  readonly icon: ReactElement;
  readonly "aria-label": string;
}

export function IconButton({ icon, ...buttonProps }: IconButtonProps): ReactElement {
  return (
    <Button {...buttonProps} data-rittick-icon-button="">
      <span aria-hidden="true" data-rittick-icon-slot="">
        {icon}
      </span>
    </Button>
  );
}
