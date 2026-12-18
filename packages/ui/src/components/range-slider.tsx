import { useId, useState } from "react";
import type { ReactElement } from "react";
import { Fieldset } from "./fieldset.js";
import type { FieldsetProps } from "./fieldset.js";
import { Label } from "./label.js";
import { Slider } from "./slider.js";
import type { SliderProps } from "./slider.js";
import { VStack } from "./stack.js";

export type RangeSliderValue = readonly [lower: number, upper: number];

export interface RangeSliderProps extends Omit<
  FieldsetProps,
  "children" | "defaultValue" | "onChange" | "value"
> {
  readonly min?: number;
  readonly max?: number;
  readonly step?: number | "any";
  readonly value?: RangeSliderValue;
  readonly defaultValue?: RangeSliderValue;
  readonly onValueChange?: (value: RangeSliderValue) => void;
  readonly lowerLabel?: string;
  readonly upperLabel?: string;
  readonly lowerName?: string;
  readonly upperName?: string;
  readonly visualStyle?: SliderProps["visualStyle"];
}

function normalizeValue(value: number, min: number, max: number, step: number | "any"): number {
  const bounded = Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;
  if (step === "any") return bounded;
  const steps = (max - min) / step;
  const maxStep = Math.floor(steps + Number.EPSILON * Math.max(1, steps));
  const index = Math.min(maxStep, Math.round((bounded - min) / step));
  return Math.min(max, Math.max(min, Number((min + index * step).toPrecision(15))));
}

export function RangeSlider({
  min: requestedMin = 0,
  max: requestedMax = 100,
  step: requestedStep = 1,
  value,
  defaultValue,
  onValueChange,
  lowerLabel = "Minimum",
  upperLabel = "Maximum",
  lowerName,
  upperName,
  visualStyle,
  form,
  ...fieldsetProps
}: RangeSliderProps): ReactElement {
  const id = useId();
  const min = Number.isFinite(requestedMin) ? requestedMin : 0;
  const max = Number.isFinite(requestedMax) ? Math.max(min, requestedMax) : Math.max(min, 100);
  const step =
    requestedStep === "any" || (Number.isFinite(requestedStep) && requestedStep > 0)
      ? requestedStep
      : 1;
  const [selection, setSelection] = useState<RangeSliderValue>(() => defaultValue ?? [min, max]);
  const current = value ?? selection;
  const first = normalizeValue(current[0], min, max, step);
  const second = normalizeValue(current[1], min, max, step);
  const lower = Math.min(first, second);
  const upper = Math.max(first, second);
  const lowerId = `${id}-lower`;
  const upperId = `${id}-upper`;
  const appearance = visualStyle ? { visualStyle } : {};

  function update(next: RangeSliderValue) {
    if (value === undefined) setSelection(next);
    onValueChange?.(next);
  }

  return (
    <Fieldset {...fieldsetProps} form={form}>
      <VStack gap="sm">
        <Label htmlFor={lowerId}>{lowerLabel}</Label>
        <Slider
          {...appearance}
          id={lowerId}
          name={lowerName}
          form={form}
          min={min}
          max={upper}
          step={step}
          value={lower}
          onChange={(event) => update([event.currentTarget.valueAsNumber, upper])}
        />
        <Label htmlFor={upperId}>{upperLabel}</Label>
        <Slider
          {...appearance}
          id={upperId}
          name={upperName}
          form={form}
          min={lower}
          max={max}
          step={step}
          value={upper}
          onChange={(event) => update([lower, event.currentTarget.valueAsNumber])}
        />
      </VStack>
    </Fieldset>
  );
}
