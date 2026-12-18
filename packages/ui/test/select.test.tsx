import { fireEvent, render, screen } from "@testing-library/react";
import { createRef, useState } from "react";
import { renderToString } from "react-dom/server";
import { expect, it } from "vitest";
import { Field, Select, ThemeProvider } from "../src/index.js";

it("preserves native options, refs, Field associations, and form data", () => {
  const selectRef = createRef<HTMLSelectElement>();
  const formRef = createRef<HTMLFormElement>();
  render(
    <form ref={formRef}>
      <Field label="Delivery" description="Choose a delivery method." required>
        {(props) => (
          <Select {...props} name="delivery" defaultValue="" ref={selectRef}>
            <option value="" disabled>
              Choose a method
            </option>
            <optgroup label="Shipping">
              <option value="standard">Standard</option>
              <option value="express" disabled>
                Express
              </option>
            </optgroup>
          </Select>
        )}
      </Field>
    </form>,
  );
  const select = screen.getByRole("combobox", { name: "Delivery" });
  expect(select).toBe(selectRef.current);
  expect(select).toHaveAccessibleDescription("Choose a delivery method.");
  expect(select).toBeRequired();
  expect(select).toBeInvalid();
  expect(screen.getByRole("option", { name: "Express" })).toBeDisabled();
  fireEvent.change(select, { target: { value: "standard" } });
  expect(select).toBeValid();
  expect(new FormData(formRef.current ?? undefined).get("delivery")).toBe("standard");
});

it("supports controlled values, disabled state, and scoped visual styles", () => {
  function Example({ disabled }: { disabled: boolean }) {
    const [value, setValue] = useState("standard");
    return (
      <ThemeProvider colorMode="dark">
        <Select
          aria-label="Delivery"
          value={value}
          disabled={disabled}
          visualStyle="cyberpunk"
          onChange={(event) => setValue(event.currentTarget.value)}
        >
          <option value="standard">Standard</option>
          <option value="express">Express</option>
        </Select>
      </ThemeProvider>
    );
  }
  const { rerender } = render(<Example disabled={false} />);
  const select = screen.getByRole("combobox", { name: "Delivery" });
  fireEvent.change(select, { target: { value: "express" } });
  expect(select).toHaveValue("express");
  expect(select).toHaveAttribute("data-rittick-color-mode", "dark");
  expect(select).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
  rerender(<Example disabled />);
  expect(select).toBeDisabled();
  expect(select).toHaveValue("express");
});

it("renders the selected option on the server", () => {
  const markup = renderToString(
    <Select aria-label="Delivery" defaultValue="standard">
      <option value="standard">Standard</option>
    </Select>,
  );
  expect(markup).toContain("<select");
  expect(markup).toContain('selected=""');
});
