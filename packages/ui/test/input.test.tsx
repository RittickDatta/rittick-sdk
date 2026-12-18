import { fireEvent, render, screen } from "@testing-library/react";
import { createRef, useState } from "react";
import { describe, expect, it } from "vitest";
import { Field, Input, ThemeProvider } from "../src/index.js";

describe("Input", () => {
  it("forwards the native control attributes and ref with scoped theme styles", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <ThemeProvider colorMode="dark" visualStyle="cyberpunk">
        <Input
          aria-label="Email address"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          size={12}
          required
          ref={ref}
          visualStyle="glassmorphism"
          style={{ inlineSize: 240 }}
        />
      </ThemeProvider>,
    );
    const input = screen.getByRole("textbox", { name: "Email address" });
    expect(input).toBe(ref.current);
    expect(input).toHaveAttribute("type", "email");
    expect(input).toHaveAttribute("name", "email");
    expect(input).toHaveAttribute("autocomplete", "email");
    expect(input).toHaveAttribute("placeholder", "you@example.com");
    expect(input).toHaveAttribute("size", "12");
    expect(input).toBeRequired();
    expect(input).toHaveAttribute("data-rittick-appearance", "field");
    expect(input).toHaveAttribute("data-rittick-visual-style", "glassmorphism");
    expect(input).toHaveAttribute("data-rittick-color-mode", "dark");
    expect(input).toHaveStyle({ inlineSize: "240px" });
  });

  it("preserves the native uncontrolled value and form data", () => {
    const ref = createRef<HTMLFormElement>();
    render(
      <form ref={ref}>
        <Input aria-label="Project name" name="project" defaultValue="Atlas" />
      </form>,
    );
    const input = screen.getByRole("textbox", { name: "Project name" });
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveValue("Atlas");
    fireEvent.change(input, { target: { value: "Gemini" } });
    expect(input).toHaveValue("Gemini");
    expect(new FormData(ref.current ?? undefined).get("project")).toBe("Gemini");
  });

  it("supports controlled edits and preserves read-only and disabled attributes", () => {
    function Example({ readOnly, disabled }: { readOnly: boolean; disabled: boolean }) {
      const [value, setValue] = useState("");
      return (
        <Input
          aria-label="Name"
          value={value}
          onChange={(event) => setValue(event.currentTarget.value.toUpperCase())}
          readOnly={readOnly}
          disabled={disabled}
        />
      );
    }

    const { rerender } = render(<Example readOnly={false} disabled={false} />);
    const input = screen.getByRole("textbox", { name: "Name" });
    fireEvent.change(input, { target: { value: "ada" } });
    expect(input).toHaveValue("ADA");
    rerender(<Example readOnly disabled />);
    expect(input).toHaveValue("ADA");
    expect(input).toHaveAttribute("readonly");
    expect(input).toBeDisabled();
  });

  it("accepts Field associations without dropping error or native constraints", () => {
    render(
      <Field
        label="Work email"
        description="Use your work domain."
        error="Enter an email."
        required
      >
        {(props) => <Input {...props} type="email" />}
      </Field>,
    );
    const input = screen.getByRole("textbox", { name: "Work email" });
    expect(input).toHaveAccessibleDescription("Use your work domain. Enter an email.");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toBeRequired();
  });
});
