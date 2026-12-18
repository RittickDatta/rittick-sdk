import type { ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";
import { RadioGroup, RadioGroupItem } from "./radio-group.js";
import type { RadioGroupProps } from "./radio-group.js";

const ratings = [1, 2, 3, 4, 5] as const;
export type RatingValue = (typeof ratings)[number];

export interface RatingInputProps extends Omit<
  RadioGroupProps,
  "children" | "value" | "defaultValue" | "onValueChange"
> {
  readonly value?: RatingValue | 0;
  readonly defaultValue?: RatingValue;
  readonly onValueChange?: (value: RatingValue) => void;
  readonly getOptionLabel?: (value: RatingValue) => string;
  readonly visualStyle?: VisualStyle;
}

export function RatingInput({
  value,
  defaultValue,
  onValueChange,
  getOptionLabel = (rating) => `${rating} of 5 stars`,
  visualStyle,
  style,
  form,
  ...groupProps
}: RatingInputProps): ReactElement {
  const scope = useThemeScope(visualStyle);
  return (
    <RadioGroup
      {...groupProps}
      {...scope}
      form={form}
      style={{ ...scope.style, ...style }}
      {...(value === undefined ? {} : { value: String(value) })}
      {...(defaultValue === undefined ? {} : { defaultValue: String(defaultValue) })}
    >
      <div data-rittick-choice-row="">
        {ratings.map((rating) => (
          <label key={rating} data-rittick-choice="" data-rittick-rating-choice="">
            <RadioGroupItem
              value={String(rating)}
              aria-label={getOptionLabel(rating)}
              form={form}
              onChange={() => onValueChange?.(rating)}
            />
            <span aria-hidden="true" data-rittick-choice-face="">
              ★
            </span>
          </label>
        ))}
      </div>
    </RadioGroup>
  );
}
