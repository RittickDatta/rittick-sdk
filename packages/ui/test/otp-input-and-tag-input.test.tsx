import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { Field, OTPInput, TagInput } from "../src/index.js";

it("normalizes OTP input, preserves leading zeroes, and participates in form validation", () => {
  const form = createRef<HTMLFormElement>();
  const onValueChange = vi.fn();
  render(
    <form ref={form}>
      <Field label="Code" required>
        {(props) => <OTPInput {...props} name="code" length={4} onValueChange={onValueChange} />}
      </Field>
    </form>,
  );
  const input = screen.getByRole("textbox", { name: "Code" });
  expect(input).toHaveAttribute("autocomplete", "one-time-code");
  expect(input).toHaveAttribute("inputmode", "numeric");
  expect(input).toBeInvalid();
  fireEvent.change(input, { target: { value: "0a12-345" } });
  expect(input).toHaveValue("0123");
  expect(onValueChange).toHaveBeenLastCalledWith("0123");
  expect(input).toBeValid();
  expect(new FormData(form.current ?? undefined).get("code")).toBe("0123");
});

it("commits unique tags, removes them with the keyboard and button, and submits repeated values", () => {
  const form = createRef<HTMLFormElement>();
  const inputRef = createRef<HTMLInputElement>();
  render(
    <form ref={form}>
      <TagInput aria-label="Tags" name="tag" defaultTags={["Docs"]} ref={inputRef} required />
    </form>,
  );
  const input = screen.getByRole("textbox", { name: "Tags" });
  expect(input).toBe(inputRef.current);
  fireEvent.change(input, { target: { value: "  UI " } });
  fireEvent.keyDown(input, { key: "Enter" });
  fireEvent.change(input, { target: { value: "UI" } });
  fireEvent.keyDown(input, { key: "Enter" });
  expect(new FormData(form.current ?? undefined).getAll("tag")).toEqual(["Docs", "UI"]);
  fireEvent.keyDown(input, { key: "Backspace" });
  expect(screen.queryByRole("button", { name: "Remove UI" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Remove Docs" }));
  expect(input).toHaveFocus();
  expect(input).toBeInvalid();
});

it("keeps controlled tags and values in the caller's state", () => {
  const onTagsChange = vi.fn();
  const onValueChange = vi.fn();
  render(
    <>
      <TagInput aria-label="Tags" tags={["Docs"]} onTagsChange={onTagsChange} />
      <OTPInput aria-label="Code" value="0021" onValueChange={onValueChange} />
    </>,
  );
  fireEvent.click(screen.getByRole("button", { name: "Remove Docs" }));
  expect(onTagsChange).toHaveBeenCalledExactlyOnceWith([]);
  expect(screen.getByRole("button", { name: "Remove Docs" })).toBeVisible();
  const code = screen.getByRole("textbox", { name: "Code" });
  fireEvent.change(code, { target: { value: "0012" } });
  expect(onValueChange).toHaveBeenCalledExactlyOnceWith("0012");
  expect(code).toHaveValue("0021");
});

it("renders a text OTP and repeated hidden tag inputs on the server", () => {
  const html = renderToString(
    <>
      <OTPInput name="code" defaultValue="001234" />
      <TagInput name="tag" defaultTags={["Docs", "UI"]} />
    </>,
  );
  expect(html).toContain('type="text"');
  expect(html).toContain('value="001234"');
  expect(html.match(/type="hidden"/gu)).toHaveLength(2);
});
