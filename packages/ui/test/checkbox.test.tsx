import { fireEvent, render, screen } from "@testing-library/react";
import { createRef, useState } from "react";
import { describe, expect, it } from "vitest";
import { Checkbox, CheckboxGroup, Label, ThemeProvider } from "../src/index.js";

describe("Checkbox", () => {
  it("forwards native props, ref, and theme and preserves uncontrolled selection", () => {
    const ref = createRef<HTMLInputElement>();
    render(
      <ThemeProvider colorMode="dark" visualStyle="glassmorphism">
        <Label>
          <Checkbox ref={ref} name="terms" value="accepted" required visualStyle="cyberpunk" />
          Accept terms
        </Label>
      </ThemeProvider>,
    );

    const input = screen.getByRole("checkbox", { name: "Accept terms" });
    expect(input).toBe(ref.current);
    expect(input).toBeRequired();
    expect(input).toHaveAttribute("data-rittick-color-mode", "dark");
    expect(input).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
    expect(input).not.toBeChecked();
    fireEvent.click(input);
    expect(input).toBeChecked();
    expect(input).toHaveAttribute("value", "accepted");
  });

  it("synchronizes the mixed state with the native property during controlled edits", () => {
    function Example() {
      const [checked, setChecked] = useState(false);
      const [indeterminate, setIndeterminate] = useState(true);
      return (
        <Checkbox
          aria-label="Select all"
          checked={checked}
          indeterminate={indeterminate}
          onChange={(event) => {
            setChecked(event.currentTarget.checked);
            setIndeterminate(false);
          }}
        />
      );
    }

    render(<Example />);
    const checkbox = screen.getByRole("checkbox", { name: "Select all" });
    expect(checkbox).toBePartiallyChecked();
    expect(checkbox).toHaveProperty("indeterminate", true);
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(checkbox).not.toHaveAttribute("aria-checked");
    expect(checkbox).toHaveProperty("indeterminate", false);
  });

  it("keeps mixed state when activation does not change the indeterminate prop", () => {
    render(<Checkbox aria-label="Select all" indeterminate />);
    const checkbox = screen.getByRole("checkbox", { name: "Select all" });
    fireEvent.click(checkbox);
    expect(checkbox).toHaveProperty("indeterminate", true);
  });
});

describe("CheckboxGroup", () => {
  it("submits checked values under the inherited name and honors explicit names", () => {
    const formRef = createRef<HTMLFormElement>();
    const groupRef = createRef<HTMLFieldSetElement>();
    render(
      <form ref={formRef}>
        <CheckboxGroup legend="Notifications" name="alerts" ref={groupRef}>
          <Checkbox aria-label="Email" value="email" defaultChecked />
          <Checkbox aria-label="SMS" value="sms" />
          <Checkbox aria-label="Push" value="push" defaultChecked />
          <Checkbox aria-label="Digest" name="digest" value="daily" defaultChecked />
        </CheckboxGroup>
      </form>,
    );

    expect(screen.getByRole("group", { name: "Notifications" })).toBe(groupRef.current);
    const data = new FormData(formRef.current ?? undefined);
    expect(data.getAll("alerts")).toEqual(["email", "push"]);
    expect(data.getAll("digest")).toEqual(["daily"]);
  });

  it("uses native fieldset disabling for its options", () => {
    render(
      <CheckboxGroup legend="Notifications" disabled>
        <Checkbox aria-label="Email" />
      </CheckboxGroup>,
    );
    expect(screen.getByRole("checkbox", { name: "Email" })).toBeDisabled();
  });
});
