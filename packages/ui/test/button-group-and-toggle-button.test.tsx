import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it, vi } from "vitest";
import { Button, ButtonGroup, ToggleButton } from "../src/index.js";

it("exposes a native group without changing the child controls", () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <ButtonGroup ref={ref} aria-label="Actions" orientation="vertical" className="actions">
      <Button>Save</Button>
      <ToggleButton>Pin</ToggleButton>
    </ButtonGroup>,
  );

  const group = screen.getByRole("group", { name: "Actions" });
  expect(ref.current).toBe(group);
  expect(group).toHaveClass("actions");
  expect(group).toHaveAttribute("data-rittick-button-group", "vertical");
  expect(group).not.toHaveAttribute("tabindex");
  expect(group).toContainElement(screen.getByRole("button", { name: "Save" }));
  expect(group).toContainElement(screen.getByRole("button", { name: "Pin", pressed: false }));
});

it("updates uncontrolled state independently and preserves the button name", () => {
  const onPressedChange = vi.fn();
  render(
    <ButtonGroup aria-label="Filters">
      <ToggleButton defaultPressed onPressedChange={onPressedChange}>
        Unread
      </ToggleButton>
      <ToggleButton>Starred</ToggleButton>
    </ButtonGroup>,
  );

  const unread = screen.getByRole("button", { name: "Unread", pressed: true });
  const starred = screen.getByRole("button", { name: "Starred", pressed: false });
  fireEvent.click(unread);
  expect(unread).toHaveAttribute("aria-pressed", "false");
  expect(starred).toHaveAttribute("aria-pressed", "false");
  fireEvent.click(unread);
  expect(unread).toHaveAttribute("aria-pressed", "true");
  expect(onPressedChange.mock.calls).toEqual([[false], [true]]);
});

it("reports controlled state changes without mutating the caller's value", () => {
  const change = vi.fn();
  const click = vi.fn();
  const ref = createRef<HTMLButtonElement>();
  const { rerender } = render(
    <ToggleButton pressed={false} defaultPressed ref={ref} onPressedChange={change} onClick={click}>
      Pin
    </ToggleButton>,
  );

  const button = screen.getByRole("button", { name: "Pin", pressed: false });
  expect(ref.current).toBe(button);
  fireEvent.click(button);
  expect(click).toHaveBeenCalledOnce();
  expect(change).toHaveBeenCalledWith(true);
  expect(button).toHaveAttribute("aria-pressed", "false");

  rerender(
    <ToggleButton pressed ref={ref} onPressedChange={change}>
      Pin
    </ToggleButton>,
  );
  expect(button).toHaveAttribute("aria-pressed", "true");
  fireEvent.click(button);
  expect(change).toHaveBeenLastCalledWith(false);
  expect(button).toHaveAttribute("aria-pressed", "true");
});

it("ignores canceled actions and disabled or loading clicks", () => {
  const change = vi.fn();
  render(
    <>
      <ToggleButton onPressedChange={change} onClick={(event) => event.preventDefault()}>
        Cancel
      </ToggleButton>
      <ToggleButton onPressedChange={change} disabled>
        Unavailable
      </ToggleButton>
      <ToggleButton onPressedChange={change} loading>
        Working
      </ToggleButton>
    </>,
  );

  for (const name of ["Cancel", "Unavailable", "Working"]) {
    const button = screen.getByRole("button", { name, pressed: false });
    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
  }
  expect(change).not.toHaveBeenCalled();
});
