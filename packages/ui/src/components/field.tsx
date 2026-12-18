import { useId } from "react";
import type { ComponentPropsWithRef, ReactElement, ReactNode } from "react";
import { Label } from "./label.js";
import { VStack } from "./stack.js";
import { Text } from "./text.js";

export interface FieldControlProps {
  readonly id: string;
  readonly required: boolean;
  readonly disabled: boolean;
  readonly "aria-describedby"?: string;
  readonly "aria-invalid"?: true;
}

export interface FieldProps extends Omit<ComponentPropsWithRef<"div">, "children"> {
  readonly label: ReactNode;
  readonly controlId?: string;
  readonly description?: string;
  readonly error?: string;
  readonly required?: boolean;
  readonly disabled?: boolean;
  readonly children: (controlProps: FieldControlProps) => ReactElement;
}

export function Field({
  label,
  controlId,
  description,
  error,
  required = false,
  disabled = false,
  children,
  ...rootProps
}: FieldProps): ReactElement {
  const generatedId = useId();
  const id = controlId ?? generatedId;
  const descriptionId = `${generatedId}-description`;
  const errorId = `${generatedId}-error`;
  const describedBy = [description && descriptionId, error && errorId].filter(Boolean).join(" ");

  return (
    <VStack {...rootProps} gap="sm">
      <Label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> (required)</span>}
      </Label>
      {children({
        id,
        required,
        disabled,
        ...(describedBy ? { "aria-describedby": describedBy } : {}),
        ...(error ? { "aria-invalid": true } : {}),
      })}
      {description && (
        <Text id={descriptionId} size="sm" tone="muted">
          {description}
        </Text>
      )}
      {error && (
        <Text id={errorId} size="sm" data-rittick-field-error="">
          {error}
        </Text>
      )}
    </VStack>
  );
}
