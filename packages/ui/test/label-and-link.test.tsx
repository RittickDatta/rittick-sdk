import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it, vi } from "vitest";
import { Label, Link, ThemeProvider } from "../src/index.js";

it("associates native labels through htmlFor and nesting and forwards the label ref", () => {
  const ref = createRef<HTMLLabelElement>();
  render(
    <>
      <Label htmlFor="email" ref={ref} className="field-label">
        Email
      </Label>
      <input id="email" type="email" />
      <Label>
        Display name <input />
      </Label>
    </>,
  );

  const email = screen.getByRole("textbox", { name: "Email" });
  const label = screen.getByText("Email");
  expect(label).toHaveClass("field-label");
  expect(ref.current).toBe(label);
  expect(ref.current?.control).toBe(email);
  expect(screen.getByRole("textbox", { name: "Display name" })).toBeInTheDocument();
});

it("renders a native anchor with attributes, a ref, and consumer event handlers", () => {
  const onClick = vi.fn((event: React.MouseEvent<HTMLAnchorElement>) => event.preventDefault());
  const ref = createRef<HTMLAnchorElement>();
  render(
    <Link href="#details" ref={ref} onClick={onClick} rel="author">
      Details
    </Link>,
  );

  const link = screen.getByRole("link", { name: "Details" });
  expect(link).toHaveAttribute("href", "#details");
  expect(link).toHaveAttribute("rel", "author");
  expect(link).toHaveAttribute("data-rittick-focus");
  expect(ref.current).toBe(link);
  fireEvent.click(link);
  expect(onClick).toHaveBeenCalledOnce();
});

it("protects new tabs and preserves caller rel tokens", () => {
  render(
    <>
      <Link href="/default" target="_blank">
        Default policy
      </Link>
      <Link href="/custom" target="_BLANK" rel={"author\tOPENER\nnofollow"}>
        Custom policy
      </Link>
      <Link href="/existing" target="_blank" rel="NOOPENER noreferrer">
        Existing policy
      </Link>
    </>,
  );

  expect(screen.getByRole("link", { name: "Default policy" })).toHaveAttribute("rel", "noopener");
  expect(screen.getByRole("link", { name: "Custom policy" })).toHaveAttribute(
    "rel",
    "author nofollow noopener",
  );
  expect(screen.getByRole("link", { name: "Existing policy" })).toHaveAttribute(
    "rel",
    "NOOPENER noreferrer",
  );
});

it("applies style overrides locally and preserves brand and mode", () => {
  render(
    <ThemeProvider colorMode="dark" visualStyle="glassmorphism" brand={{ fontFamily: "Georgia" }}>
      <Label visualStyle="cyberpunk" style={{ fontWeight: 700 }}>
        Label
      </Label>
      <Link href="#details">Details</Link>
    </ThemeProvider>,
  );

  const label = screen.getByText("Label");
  const link = screen.getByRole("link");
  expect(label).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
  expect(label).toHaveStyle({ fontWeight: 700 });
  expect(link).toHaveAttribute("data-rittick-visual-style", "glassmorphism");
  expect(link).toHaveAttribute("data-rittick-color-mode", "dark");
  expect(link.style.getPropertyValue("--rittick-font-family")).toBe("Georgia");
});
