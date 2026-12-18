import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it, vi } from "vitest";
import { Combobox, Field, MultiSelect } from "../src/index.js";

const options = [
  { value: "en", label: "English" },
  { value: "fr", label: "French", disabled: true },
  { value: "es", label: "Spanish" },
];

it("filters, skips disabled options and submits the selected value", () => {
  const form = createRef<HTMLFormElement>();
  render(
    <form ref={form}>
      <Field label="Language" required>
        {(props) => <Combobox {...props} name="language" options={options} />}
      </Field>
    </form>,
  );
  const input = screen.getByRole("combobox", { name: "Language" });
  expect(input).toBeInvalid();
  fireEvent.keyDown(input, { key: "ArrowDown" });
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(input).toHaveAttribute(
    "aria-activedescendant",
    screen.getByRole("option", { name: "Spanish" }).id,
  );
  fireEvent.keyDown(input, { key: "Enter" });
  expect(input).toHaveValue("Spanish");
  expect(input).toBeValid();
  expect(new FormData(form.current ?? undefined).get("language")).toBe("es");
  fireEvent.change(input, { target: { value: "zzz" } });
  expect(screen.getByRole("status")).toHaveTextContent("No options found");
  fireEvent.keyDown(input, { key: "Escape" });
  expect(input).toHaveValue("Spanish");
  expect(screen.queryByRole("listbox")).toBeNull();
});

it("reports a controlled selection and restores its display without committing a draft", () => {
  const onValueChange = vi.fn();
  render(
    <Combobox aria-label="Language" options={options} value="en" onValueChange={onValueChange} />,
  );
  const input = screen.getByRole("combobox");
  fireEvent.change(input, { target: { value: "spa" } });
  fireEvent.click(screen.getByRole("option", { name: "Spanish" }));
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("es");
  expect(input).toHaveValue("English");
  fireEvent.change(input, { target: { value: "fr" } });
  fireEvent.click(screen.getByRole("option", { name: "French" }));
  expect(onValueChange).toHaveBeenCalledTimes(1);
  fireEvent.blur(input);
  expect(input).toHaveValue("English");
});

it("uses a native multiple listbox and serializes repeated values", () => {
  const form = createRef<HTMLFormElement>();
  render(
    <form ref={form}>
      <MultiSelect aria-label="Languages" name="languages" defaultValue={["en", "es"]}>
        <option value="en">English</option>
        <option value="fr" disabled>
          French
        </option>
        <option value="es">Spanish</option>
      </MultiSelect>
    </form>,
  );
  expect(screen.getByRole("listbox", { name: "Languages" })).toHaveValue(["en", "es"]);
  expect(screen.getByRole("option", { name: "French" })).toBeDisabled();
  expect(new FormData(form.current ?? undefined).getAll("languages")).toEqual(["en", "es"]);
});
