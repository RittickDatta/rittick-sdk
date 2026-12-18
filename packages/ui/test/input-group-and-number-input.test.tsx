import { fireEvent, render, screen } from "@testing-library/react";
import { createRef, useState } from "react";
import { describe, expect, it } from "vitest";
import { Field, InputGroup, NumberInput, ThemeProvider } from "../src/index.js";

describe("InputGroup", () => {
  it("preserves the control, add-ons, group name, and root ref", () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <InputGroup
        ref={ref}
        aria-label="Amount controls"
        start={<span>USD</span>}
        end={<button type="button">Clear</button>}
      >
        <NumberInput aria-label="Amount" />
      </InputGroup>,
    );
    const group = screen.getByRole("group", { name: "Amount controls" });
    expect(group).toBe(ref.current);
    expect(group).toContainElement(screen.getByText("USD"));
    expect(group).toContainElement(screen.getByRole("spinbutton", { name: "Amount" }));
    expect(group).toContainElement(screen.getByRole("button", { name: "Clear" }));
  });

  it("supports optional add-ons, anonymous layout, and caller-supplied roles", () => {
    const { rerender } = render(
      <InputGroup>
        <NumberInput aria-label="Amount" />
      </InputGroup>,
    );
    expect(screen.queryByRole("group")).toBeNull();
    rerender(
      <InputGroup role="presentation" aria-label="Amount controls" start={0}>
        <NumberInput aria-label="Amount" />
      </InputGroup>,
    );
    expect(screen.getByText("0").closest("[data-rittick-input-group]")).toHaveAttribute(
      "role",
      "presentation",
    );
  });
});

describe("NumberInput", () => {
  it("preserves numeric constraints, form values, and Field associations", () => {
    const formRef = createRef<HTMLFormElement>();
    const controlRef = createRef<HTMLInputElement>();
    render(
      <form ref={formRef}>
        <Field label="Amount" description="In US dollars." required>
          {(props) => (
            <InputGroup start="USD">
              <NumberInput
                {...props}
                name="amount"
                min={0}
                max={10}
                step={0.5}
                defaultValue={2.5}
                ref={controlRef}
              />
            </InputGroup>
          )}
        </Field>
      </form>,
    );
    const amount = screen.getByRole("spinbutton", { name: "Amount" });
    expect(amount).toBe(controlRef.current);
    expect(amount).toHaveAttribute("type", "number");
    expect(amount).toHaveAttribute("min", "0");
    expect(amount).toHaveAttribute("max", "10");
    expect(amount).toHaveAttribute("step", "0.5");
    expect(amount).toHaveAccessibleDescription("In US dollars.");
    expect(amount).toBeRequired();
    expect(amount).toHaveValue(2.5);
    expect(new FormData(formRef.current ?? undefined).get("amount")).toBe("2.5");
  });

  it("supports controlled editing, including an empty numeric value", () => {
    function Example() {
      const [value, setValue] = useState("2.5");
      return (
        <ThemeProvider visualStyle="cyberpunk">
          <NumberInput
            aria-label="Amount"
            step="any"
            value={value}
            onChange={(event) => setValue(event.currentTarget.value)}
          />
        </ThemeProvider>
      );
    }

    render(<Example />);
    const amount = screen.getByRole("spinbutton", { name: "Amount" });
    expect(amount).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
    fireEvent.change(amount, { target: { value: "" } });
    expect(amount).toHaveValue(null);
    fireEvent.change(amount, { target: { value: "2.75" } });
    expect(amount).toHaveValue(2.75);
  });
});
