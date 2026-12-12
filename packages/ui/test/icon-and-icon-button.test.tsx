import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it, vi } from "vitest";
import { Icon, IconButton, ThemeProvider } from "../src/index.js";

const glyph = <path d="M12 5v14M5 12h14" />;

it("keeps icons decorative by default and gives a labeled icon image semantics", () => {
  const ref = createRef<SVGSVGElement>();
  render(
    <>
      <Icon data-testid="decoration">{glyph}</Icon>
      <Icon label="Add" ref={ref} size={18} viewBox="0 0 32 32" strokeWidth={3}>
        {glyph}
      </Icon>
      <Icon label=" " data-testid="blank">
        {glyph}
      </Icon>
    </>,
  );

  const image = screen.getByRole("img", { name: "Add" });
  expect(ref.current).toBe(image);
  expect(image).toHaveAttribute("width", "18");
  expect(image).toHaveAttribute("height", "18");
  expect(image).toHaveAttribute("viewBox", "0 0 32 32");
  expect(image).toHaveAttribute("stroke", "currentColor");
  expect(image).toHaveAttribute("stroke-width", "3");
  expect(screen.getByTestId("decoration")).toHaveAttribute("aria-hidden", "true");
  expect(screen.getByTestId("decoration")).toHaveAttribute("focusable", "false");
  expect(screen.getByTestId("blank")).toHaveAttribute("aria-hidden", "true");
});

it("uses the action label, hides decorative artwork, and forwards Button behavior", () => {
  const ref = createRef<HTMLButtonElement>();
  const onClick = vi.fn();
  render(
    <ThemeProvider visualStyle="glassmorphism">
      <IconButton
        aria-label="Add item"
        icon={<Icon label="Plus glyph">{glyph}</Icon>}
        ref={ref}
        variant="outline"
        size="lg"
        onClick={onClick}
      />
    </ThemeProvider>,
  );

  const button = screen.getByRole("button", { name: "Add item" });
  expect(screen.queryByRole("img", { name: "Plus glyph" })).toBeNull();
  expect(ref.current).toBe(button);
  expect(button).toHaveAttribute("type", "button");
  expect(button).toHaveAttribute("data-rittick-variant", "outline");
  expect(button).toHaveAttribute("data-rittick-size", "lg");
  expect(button).toHaveAttribute("data-rittick-visual-style", "glassmorphism");
  fireEvent.click(button);
  expect(onClick).toHaveBeenCalledOnce();
});

it("blocks activation while loading or disabled and retains the action name", () => {
  const onClick = vi.fn();
  const icon = <Icon>{glyph}</Icon>;
  const { rerender } = render(
    <>
      <IconButton aria-label="Add item" icon={icon} loading onClick={onClick} />
      <IconButton aria-label="Remove item" icon={icon} disabled onClick={onClick} />
    </>,
  );

  const loading = screen.getByRole("button", { name: "Add item" });
  const disabled = screen.getByRole("button", { name: "Remove item" });
  expect(loading).toBeDisabled();
  expect(loading).toHaveAttribute("aria-busy", "true");
  expect(disabled).toBeDisabled();
  fireEvent.click(loading);
  fireEvent.click(disabled);
  expect(onClick).not.toHaveBeenCalled();
  rerender(<IconButton aria-label="Add item" icon={icon} onClick={onClick} />);
  expect(loading).toBeEnabled();
  fireEvent.click(loading);
  expect(onClick).toHaveBeenCalledOnce();
});
