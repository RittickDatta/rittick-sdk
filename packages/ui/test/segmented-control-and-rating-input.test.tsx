import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { RatingInput, SegmentedControl } from "../src/index.js";

const options = [
  { value: "list", label: "List" },
  { value: "grid", label: "Grid" },
  { value: "map", label: "Map", disabled: true },
];

it("uses named native choices and submits only the selected segment", () => {
  const ref = createRef<HTMLFieldSetElement>();
  const form = createRef<HTMLFormElement>();
  render(
    <form ref={form}>
      <SegmentedControl legend="View" name="view" options={options} defaultValue="list" ref={ref} />
    </form>,
  );
  expect(screen.getByRole("radiogroup", { name: "View" })).toBe(ref.current);
  expect(screen.getByRole("radio", { name: "Map" })).toBeDisabled();
  fireEvent.click(screen.getByText("Grid"));
  expect(screen.getByRole("radio", { name: "Grid" })).toBeChecked();
  expect(screen.getByRole("radio", { name: "List" })).not.toBeChecked();
  expect(new FormData(form.current ?? undefined).get("view")).toBe("grid");
});

it("supports externally controlled segment and rating changes", () => {
  const onSegment = vi.fn();
  const onRating = vi.fn();
  const { rerender } = render(
    <>
      <SegmentedControl legend="View" options={options} value="list" onValueChange={onSegment} />
      <RatingInput legend="Quality" value={0} onValueChange={onRating} />
    </>,
  );
  fireEvent.click(screen.getByRole("radio", { name: "Grid" }));
  fireEvent.click(screen.getByRole("radio", { name: "4 of 5 stars" }));
  expect(onSegment).toHaveBeenCalledExactlyOnceWith("grid");
  expect(onRating).toHaveBeenCalledExactlyOnceWith(4);
  expect(screen.getByRole("radio", { name: "4 of 5 stars" })).not.toBeChecked();
  rerender(<RatingInput legend="Quality" value={4} disabled />);
  expect(screen.getByRole("radio", { name: "4 of 5 stars" })).toBeChecked();
  expect(screen.getByRole("radio", { name: "5 of 5 stars" })).toBeDisabled();
});

it("renders named native rating choices and a default selection on the server", () => {
  const markup = renderToString(<RatingInput legend="Quality" name="quality" defaultValue={3} />);
  expect(markup.match(/type="radio"/gu)).toHaveLength(5);
  expect(markup).toContain('aria-label="3 of 5 stars"');
  expect(markup).toContain('checked=""');
  expect(markup).toContain("<legend>Quality</legend>");
});
