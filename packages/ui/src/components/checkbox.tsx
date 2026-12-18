import { use, useImperativeHandle, useLayoutEffect, useRef } from "react";
import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";
import { CheckboxGroupNameContext } from "./checkbox-group.js";

export interface CheckboxProps extends Omit<
  ComponentPropsWithRef<"input">,
  "type" | "children" | "dangerouslySetInnerHTML" | "aria-checked"
> {
  readonly indeterminate?: boolean;
  readonly visualStyle?: VisualStyle;
}

export function Checkbox({
  name,
  indeterminate = false,
  visualStyle,
  style,
  onChange,
  ref,
  ...elementProps
}: CheckboxProps): ReactElement {
  const groupName = use(CheckboxGroupNameContext);
  const scope = useThemeScope(visualStyle);
  const inputRef = useRef<HTMLInputElement>(null);

  useLayoutEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  useImperativeHandle(ref, () => inputRef.current!, []);

  return (
    <input
      {...elementProps}
      {...scope}
      ref={inputRef}
      type="checkbox"
      name={name ?? groupName}
      aria-checked={indeterminate ? "mixed" : undefined}
      data-rittick-checkbox=""
      data-rittick-focus=""
      data-rittick-target=""
      style={{ ...scope.style, ...style }}
      onChange={(event) => {
        event.currentTarget.indeterminate = indeterminate;
        onChange?.(event);
      }}
    />
  );
}
