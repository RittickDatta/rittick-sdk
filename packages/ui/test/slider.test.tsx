import { fireEvent, render, screen } from "@testing-library/react";
import { createRef, useState } from "react";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { Field, RangeSlider, Slider, ThemeProvider } from "../src/index.js";
import type { RangeSliderValue } from "../src/index.js";

it("preserves native Slider constraints, Field naming, and refs", () => {
  const ref = createRef<HTMLInputElement>();
  render(
    <ThemeProvider colorMode="dark">
      <Field label="Volume" description="Speaker volume">
        {(props) => <Slider {...props} ref={ref} min={0} max={10} step={0.5} defaultValue={2.5} />}
      </Field>
    </ThemeProvider>,
  );
  const slider = screen.getByRole("slider", { name: "Volume" });
  expect(slider).toBe(ref.current);
  expect(slider).toHaveAccessibleDescription("Speaker volume");
  expect(slider).toHaveValue("2.5");
  expect(slider).toHaveAttribute("step", "0.5");
  expect(slider).toHaveAttribute("data-rittick-color-mode", "dark");
});

it("orders and snaps RangeSlider values and keeps submitted values in bounds", () => {
  const form = createRef<HTMLFormElement>();
  const onValueChange = vi.fn();
  render(
    <form ref={form}>
      <RangeSlider
        legend="Price"
        min={0.1}
        max={0.4}
        step={0.1}
        defaultValue={[1, 0.19]}
        lowerName="from"
        upperName="to"
        onValueChange={onValueChange}
      />
    </form>,
  );
  const from = screen.getByRole("slider", { name: "Minimum" });
  const to = screen.getByRole("slider", { name: "Maximum" });
  expect(from).toHaveValue("0.2");
  expect(to).toHaveValue("0.4");
  fireEvent.change(from, { target: { value: "0.3" } });
  expect(onValueChange).toHaveBeenLastCalledWith([0.3, 0.4]);
  expect(to).toHaveAttribute("min", "0.3");
  expect(new FormData(form.current ?? undefined).get("from")).toBe("0.3");
});

it("supports a controlled range and native group disabling", () => {
  function Example({ disabled }: { disabled?: boolean }) {
    const [value, setValue] = useState<RangeSliderValue>([2, 8]);
    return (
      <RangeSlider
        legend="Interval"
        min={0}
        max={10}
        step="any"
        value={value}
        onValueChange={setValue}
        disabled={disabled}
      />
    );
  }
  const { rerender } = render(<Example />);
  const lower = screen.getByRole("slider", { name: "Minimum" });
  const upper = screen.getByRole("slider", { name: "Maximum" });
  fireEvent.change(upper, { target: { value: "6.5" } });
  expect(upper).toHaveValue("6.5");
  expect(lower).toHaveAttribute("max", "6.5");
  rerender(<Example disabled />);
  expect(lower).toBeDisabled();
  expect(upper).toBeDisabled();
});

it("renders both labeled controls on the server", () => {
  const markup = renderToString(
    <RangeSlider legend="Interval" lowerName="start" upperName="end" />,
  );
  expect(markup).toContain("<legend>Interval</legend>");
  expect(markup.match(/type="range"/gu)).toHaveLength(2);
  expect(markup).toContain('name="start"');
  expect(markup).toContain('name="end"');
});
