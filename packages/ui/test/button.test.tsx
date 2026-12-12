import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it, vi } from "vitest";
import { Button, ThemeProvider } from "../src/index.js";

it("defaults to a native button and submits or resets only with an explicit type", () => {
  const submit = vi.fn((event: React.FormEvent) => event.preventDefault());
  const reset = vi.fn();
  const click = vi.fn();
  const ref = createRef<HTMLButtonElement>();
  render(
    <form onSubmit={submit} onReset={reset}>
      <Button ref={ref} onClick={click}>
        Preview
      </Button>
      <Button type="submit">Save</Button>
      <Button type="reset">Reset</Button>
    </form>,
  );

  const preview = screen.getByRole("button", { name: "Preview" });
  expect(preview).toHaveAttribute("type", "button");
  expect(ref.current).toBe(preview);
  fireEvent.click(preview);
  expect(click).toHaveBeenCalledOnce();
  expect(submit).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Save" }));
  expect(submit).toHaveBeenCalledOnce();
  fireEvent.click(screen.getByRole("button", { name: "Reset" }));
  expect(reset).toHaveBeenCalledOnce();
});

it("blocks activation while disabled or loading and restores it when loading ends", () => {
  const activate = vi.fn();
  const { rerender } = render(
    <>
      <Button disabled onClick={activate}>
        Unavailable
      </Button>
      <Button loading onClick={activate}>
        Save
      </Button>
    </>,
  );

  const disabled = screen.getByRole("button", { name: "Unavailable" });
  const busy = screen.getByRole("button", { name: "Save" });
  expect(disabled).toBeDisabled();
  expect(busy).toBeDisabled();
  expect(busy).toHaveAttribute("aria-busy", "true");
  expect(screen.getByText("…")).toHaveAttribute("aria-hidden", "true");
  fireEvent.click(disabled);
  fireEvent.click(busy);
  expect(activate).not.toHaveBeenCalled();

  rerender(
    <>
      <Button disabled onClick={activate}>
        Unavailable
      </Button>
      <Button onClick={activate}>Save</Button>
    </>,
  );
  expect(busy).toBeEnabled();
  expect(busy).not.toHaveAttribute("aria-busy");
  expect(screen.queryByText("…")).toBeNull();
  fireEvent.click(busy);
  expect(activate).toHaveBeenCalledOnce();
});

it("keeps appearance choices local while forwarding consumer attributes and styles", () => {
  render(
    <ThemeProvider colorMode="dark" visualStyle="glassmorphism" brand={{ fontFamily: "Georgia" }}>
      <Button
        size="lg"
        variant="outline"
        visualStyle="cyberpunk"
        aria-pressed="true"
        className="action"
        style={{ padding: "1rem" }}
      >
        Action
      </Button>
      <Button>Cancel</Button>
    </ThemeProvider>,
  );

  const action = screen.getByRole("button", { name: "Action", pressed: true });
  expect(action).toHaveAttribute("data-rittick-size", "lg");
  expect(action).toHaveAttribute("data-rittick-variant", "outline");
  expect(action).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
  expect(action).toHaveAttribute("data-rittick-color-mode", "dark");
  expect(action).toHaveClass("action");
  expect(action).toHaveStyle({ padding: "1rem" });
  expect(action.style.getPropertyValue("--rittick-font-family")).toBe("Georgia");
  expect(screen.getByRole("button", { name: "Cancel" })).toHaveAttribute(
    "data-rittick-visual-style",
    "glassmorphism",
  );
});
