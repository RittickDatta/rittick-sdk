import type { ReactElement, ReactNode } from "react";
import { useThemeScope } from "../theme/theme-scope.js";
import type { VisualStyle } from "../theme/theme-provider.js";
import { RadioGroup, RadioGroupItem } from "./radio-group.js";
import type { RadioGroupProps } from "./radio-group.js";

export interface SegmentedControlOption {
  readonly value: string;
  readonly label: ReactNode;
  readonly disabled?: boolean | undefined;
}

export interface SegmentedControlProps extends Omit<RadioGroupProps, "children"> {
  readonly options: readonly SegmentedControlOption[];
  readonly visualStyle?: VisualStyle;
}

export function SegmentedControl({
  options,
  visualStyle,
  style,
  form,
  ...groupProps
}: SegmentedControlProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <RadioGroup {...groupProps} {...scope} form={form} style={{ ...scope.style, ...style }}>
      <div data-rittick-choice-row="">
        {options.map((option) => (
          <label key={option.value} data-rittick-choice="">
            <RadioGroupItem value={option.value} disabled={option.disabled} form={form} />
            <span data-rittick-choice-face="">{option.label}</span>
          </label>
        ))}
      </div>
    </RadioGroup>
  );
}
