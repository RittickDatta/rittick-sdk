import { fireEvent, render, screen } from "@testing-library/react";
import { createRef, useState } from "react";
import { describe, expect, it, vi } from "vitest";
import { Label, RadioGroup, RadioGroupItem } from "../src/index.js";

describe("RadioGroup", () => {
  it("uses the legend for its name and submits only the checked value", () => {
    const formRef = createRef<HTMLFormElement>();
    const groupRef = createRef<HTMLFieldSetElement>();
    const inputRef = createRef<HTMLInputElement>();
    const onValueChange = vi.fn();
    render(
      <form ref={formRef}>
        <RadioGroup
          legend="Delivery"
          name="delivery"
          defaultValue="standard"
          required
          ref={groupRef}
          onValueChange={onValueChange}
        >
          <Label>
            <RadioGroupItem value="standard" /> Standard
          </Label>
          <Label>
            <RadioGroupItem value="express" ref={inputRef} /> Express
          </Label>
        </RadioGroup>
      </form>,
    );

    const group = screen.getByRole("radiogroup", { name: "Delivery" });
    const standard = screen.getByRole("radio", { name: "Standard" });
    const express = screen.getByRole("radio", { name: "Express" });
    expect(group).toBe(groupRef.current);
    expect(group).toHaveAttribute("aria-required", "true");
    expect(express).toBe(inputRef.current);
    expect(express).toBeRequired();
    expect(standard).toBeChecked();
    expect(express).not.toBeChecked();
    fireEvent.click(express);
    expect(express).toBeChecked();
    expect(standard).not.toBeChecked();
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith("express");
    expect(new FormData(formRef.current ?? undefined).getAll("delivery")).toEqual(["express"]);
  });

  it("supports controlled state, per-item events, and style overrides", () => {
    const onChange = vi.fn();
    function Example() {
      const [value, setValue] = useState("email");
      return (
        <RadioGroup legend="Contact" value={value} onValueChange={setValue}>
          <Label>
            <RadioGroupItem value="email" /> Email
          </Label>
          <Label>
            <RadioGroupItem value="phone" onChange={onChange} visualStyle="cyberpunk" /> Phone
          </Label>
        </RadioGroup>
      );
    }
    render(<Example />);

    const email = screen.getByRole("radio", { name: "Email" });
    const phone = screen.getByRole("radio", { name: "Phone" });
    expect(email).toBeChecked();
    fireEvent.click(phone);
    expect(phone).toBeChecked();
    expect(email).not.toBeChecked();
    expect(onChange).toHaveBeenCalledOnce();
    expect(phone).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
  });

  it("generates independent names and honors group and item disabling", () => {
    render(
      <>
        <RadioGroup legend="First group" defaultValue="one">
          <Label>
            <RadioGroupItem value="one" /> First option
          </Label>
          <Label>
            <RadioGroupItem value="two" disabled /> Disabled option
          </Label>
        </RadioGroup>
        <RadioGroup legend="Second group" defaultValue="one" disabled>
          <Label>
            <RadioGroupItem value="one" /> Second option
          </Label>
        </RadioGroup>
      </>,
    );

    const first = screen.getByRole("radio", { name: "First option" });
    const disabled = screen.getByRole("radio", { name: "Disabled option" });
    const second = screen.getByRole("radio", { name: "Second option" });
    expect(first).toHaveAttribute("name", disabled.getAttribute("name"));
    expect(first.getAttribute("name")).not.toBe(second.getAttribute("name"));
    expect(first).toBeChecked();
    expect(second).toBeChecked();
    expect(disabled).toBeDisabled();
    expect(second).toBeDisabled();
  });

  it("reports a missing group for standalone items", () => {
    expect(() => render(<RadioGroupItem value="standard" />)).toThrow(
      "RadioGroupItem must be rendered inside a RadioGroup.",
    );
  });
});
