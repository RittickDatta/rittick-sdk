import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { describe, expect, it } from "vitest";
import { Field, Fieldset } from "../src/index.js";

describe("Field", () => {
  it("associates the label, helper text, and error with a native control", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Field
        ref={ref}
        id="email-field"
        controlId="contact-email"
        label="Email"
        description="Use your work address."
        error="Enter a valid address."
        required
      >
        {(props) => <input {...props} type="email" />}
      </Field>,
    );

    const input = screen.getByRole("textbox", { name: "Email" });
    expect(ref.current).toHaveAttribute("id", "email-field");
    expect(input).toHaveAttribute("id", "contact-email");
    expect(input).toBeRequired();
    expect(input).toBeInvalid();
    expect(input).toHaveAccessibleDescription("Use your work address. Enter a valid address.");
    expect(screen.getByText("(required)")).toHaveAttribute("aria-hidden", "true");
    const label = screen.getByText("Email", { selector: "label" });
    expect(label).toHaveAttribute("for", "contact-email");
  });

  it("updates the description and invalid state without replacing the control", () => {
    function example(error: string) {
      return (
        <Field label="Team" description="Select your team." error={error}>
          {(props) => (
            <select {...props} defaultValue="ops">
              <option value="ops">Operations</option>
              <option value="sales">Sales</option>
            </select>
          )}
        </Field>
      );
    }
    const { rerender } = render(example("Select an active team."));
    const control = screen.getByRole("combobox", { name: "Team" });
    fireEvent.change(control, { target: { value: "sales" } });
    rerender(example(""));
    expect(screen.getByRole("combobox", { name: "Team" })).toBe(control);
    expect(control).toHaveValue("sales");
    expect(control).not.toHaveAttribute("aria-invalid");
    expect(control).toHaveAccessibleDescription("Select your team.");
    expect(screen.queryByText("Select an active team.")).toBeNull();
  });

  it("generates distinct associations and passes the disabled state to the control", () => {
    render(
      <>
        <Field label="First name" disabled>
          {(props) => <input {...props} />}
        </Field>
        <Field label="Last name" error="Enter your last name.">
          {(props) => <input {...props} />}
        </Field>
      </>,
    );
    const first = screen.getByRole("textbox", { name: "First name" });
    const last = screen.getByRole("textbox", { name: "Last name" });
    expect(first.id).not.toBe(last.id);
    expect(first).toBeDisabled();
    expect(first).not.toHaveAttribute("aria-describedby");
    expect(last).toBeEnabled();
    expect(last).toHaveAccessibleDescription("Enter your last name.");
  });
});

it("uses a native legend and fieldset disabling while forwarding the group ref", () => {
  const ref = createRef<HTMLFieldSetElement>();
  render(
    <Fieldset legend="Contact details" disabled ref={ref}>
      <Field label="Email">{(props) => <input {...props} />}</Field>
    </Fieldset>,
  );
  expect(screen.getByRole("group", { name: "Contact details" })).toBe(ref.current);
  expect(screen.getByRole("textbox", { name: "Email" })).toBeDisabled();
});
