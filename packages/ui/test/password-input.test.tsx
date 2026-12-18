import { fireEvent, render, screen } from "@testing-library/react";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Field, PasswordInput } from "../src/index.js";

describe("PasswordInput", () => {
  it("starts masked and toggles visibility without replacing the input or submitting the form", () => {
    const ref = createRef<HTMLInputElement>();
    const onSubmit = vi.fn((event: React.SubmitEvent<HTMLFormElement>) => event.preventDefault());
    render(
      <form onSubmit={onSubmit}>
        <PasswordInput
          aria-label="Password"
          name="password"
          ref={ref}
          defaultValue="example-only"
        />
      </form>,
    );

    const input = screen.getByLabelText("Password", { exact: true });
    const toggle = screen.getByRole("button", { name: "Show password" });
    expect(input).toBe(ref.current);
    expect(input).toHaveAttribute("type", "password");
    expect(input).toHaveAttribute("autocomplete", "current-password");
    expect(toggle).toHaveAttribute("type", "button");
    expect(toggle).toHaveAttribute("aria-controls", input.id);

    fireEvent.click(toggle);
    expect(screen.getByRole("button", { name: "Hide password" })).toBe(toggle);
    expect(screen.getByLabelText("Password", { exact: true })).toBe(input);
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveValue("example-only");
    fireEvent.click(toggle);
    expect(input).toHaveAttribute("type", "password");
    expect(input).toHaveValue("example-only");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("composes with Field and forwards controlled edits, autocomplete, and style", () => {
    function Example() {
      const [value, setValue] = useState("");
      return (
        <Field label="New password" description="Use a unique password." required>
          {(props) => (
            <PasswordInput
              {...props}
              autoComplete="new-password"
              visualStyle="cyberpunk"
              value={value}
              onChange={(event) => setValue(event.currentTarget.value)}
            />
          )}
        </Field>
      );
    }

    render(<Example />);
    const input = screen.getByLabelText("New password (required)");
    const toggle = screen.getByRole("button", { name: "Show password" });
    expect(input).toHaveAccessibleDescription("Use a unique password.");
    expect(input).toHaveAccessibleName("New password");
    expect(input).toBeRequired();
    expect(input).toHaveAttribute("autocomplete", "new-password");
    expect(input).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
    expect(toggle).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
    expect(toggle).toHaveAttribute("aria-controls", input.id);
    fireEvent.change(input, { target: { value: "typed-example" } });
    fireEvent.click(toggle);
    expect(input).toHaveValue("typed-example");
  });

  it("disables both controls and allows visibility changes on read-only values", () => {
    const { rerender } = render(
      <PasswordInput aria-label="Password" id="password" defaultValue="example-only" disabled />,
    );
    const input = screen.getByLabelText("Password", { exact: true });
    const toggle = screen.getByRole("button", { name: "Show password" });
    expect(input).toBeDisabled();
    expect(toggle).toBeDisabled();
    expect(toggle).toHaveAttribute("aria-controls", "password");
    fireEvent.click(toggle);
    expect(input).toHaveAttribute("type", "password");

    rerender(
      <PasswordInput aria-label="Password" id="password" defaultValue="example-only" readOnly />,
    );
    expect(input).toHaveAttribute("readonly");
    expect(toggle).toBeEnabled();
    fireEvent.click(toggle);
    expect(input).toHaveAttribute("type", "text");
  });
});
