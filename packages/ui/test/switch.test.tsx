import { fireEvent, render, screen } from "@testing-library/react";
import { createRef, useState } from "react";
import { expect, it } from "vitest";
import { Label, Switch, ThemeProvider } from "../src/index.js";

it("preserves native selection, label activation, the input ref, and form data", () => {
  const ref = createRef<HTMLInputElement>();
  const form = createRef<HTMLFormElement>();
  render(
    <form ref={form}>
      <Label htmlFor="alerts">Alerts</Label>
      <Switch id="alerts" name="alerts" value="enabled" ref={ref} />
    </form>,
  );
  const toggle = screen.getByRole("switch", { name: "Alerts" });
  expect(toggle).toBe(ref.current);
  expect(toggle).not.toBeChecked();
  fireEvent.click(screen.getByText("Alerts"));
  expect(toggle).toBeChecked();
  expect(new FormData(form.current ?? undefined).get("alerts")).toBe("enabled");
});

it("supports controlled state, disabled behavior, and scoped appearance", () => {
  function Example({ disabled }: { disabled: boolean }) {
    const [checked, setChecked] = useState(true);
    return (
      <ThemeProvider colorMode="dark">
        <Switch
          aria-label="Alerts"
          checked={checked}
          disabled={disabled}
          onChange={(event) => setChecked(event.currentTarget.checked)}
          visualStyle="cyberpunk"
        />
      </ThemeProvider>
    );
  }

  const { rerender } = render(<Example disabled={false} />);
  const toggle = screen.getByRole("switch", { name: "Alerts" });
  expect(toggle).toBeChecked();
  expect(toggle.parentElement).toHaveAttribute("data-rittick-color-mode", "dark");
  expect(toggle.parentElement).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
  fireEvent.click(toggle);
  expect(toggle).not.toBeChecked();
  rerender(<Example disabled />);
  expect(toggle).toBeDisabled();
});
