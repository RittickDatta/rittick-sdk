import { createContext, use, useId, useState } from "react";
import type { ComponentPropsWithRef, ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";
import { Fieldset } from "./fieldset.js";
import type { FieldsetProps } from "./fieldset.js";
import { VStack } from "./stack.js";

export interface RadioGroupProps extends Omit<FieldsetProps, "role"> {
  readonly value?: string;
  readonly defaultValue?: string;
  readonly required?: boolean;
  readonly onValueChange?: (value: string) => void;
}

export interface RadioGroupItemProps extends Omit<
  ComponentPropsWithRef<"input">,
  | "aria-checked"
  | "checked"
  | "children"
  | "dangerouslySetInnerHTML"
  | "defaultChecked"
  | "name"
  | "required"
  | "type"
  | "value"
> {
  readonly value: string;
  readonly visualStyle?: VisualStyle;
}

interface RadioGroupContextValue {
  readonly name: string;
  readonly value: string | undefined;
  readonly initialValue: string | undefined;
  readonly required: boolean;
  readonly onValueChange: RadioGroupProps["onValueChange"];
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export function RadioGroup({
  name,
  value,
  defaultValue,
  required = false,
  onValueChange,
  children,
  ...fieldsetProps
}: RadioGroupProps): ReactElement {
  const generatedId = useId();
  const [initialValue] = useState(defaultValue);
  const groupName = name ?? generatedId;

  return (
    <Fieldset
      {...fieldsetProps}
      name={groupName}
      role="radiogroup"
      aria-required={required || undefined}
    >
      <RadioGroupContext value={{ name: groupName, value, initialValue, required, onValueChange }}>
        <VStack gap="sm">{children}</VStack>
      </RadioGroupContext>
    </Fieldset>
  );
}

export function RadioGroupItem({
  value,
  visualStyle,
  style,
  onChange,
  ...elementProps
}: RadioGroupItemProps): ReactElement {
  const group = use(RadioGroupContext);
  const scope = useThemeScope(visualStyle);
  if (!group) {
    throw new Error("RadioGroupItem must be rendered inside a RadioGroup.");
  }

  return (
    <input
      {...elementProps}
      {...scope}
      type="radio"
      name={group.name}
      value={value}
      required={group.required}
      checked={group.value === undefined ? undefined : group.value === value}
      defaultChecked={group.value === undefined ? group.initialValue === value : undefined}
      data-rittick-radio=""
      data-rittick-focus=""
      data-rittick-target=""
      style={{ ...scope.style, ...style }}
      onChange={(event) => {
        onChange?.(event);
        group.onValueChange?.(value);
      }}
    />
  );
}
