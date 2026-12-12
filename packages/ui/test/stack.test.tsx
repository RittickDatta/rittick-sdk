import { render, screen, within } from "@testing-library/react";
import { createRef } from "react";
import { expect, it } from "vitest";
import { HStack, Stack, VStack } from "../src/index.js";

it("defaults to a vertical stack with medium spacing and no wrapping", () => {
  render(
    <Stack data-testid="stack">
      <span>First</span>
      <span>Second</span>
    </Stack>,
  );
  const stack = screen.getByTestId("stack");
  expect(stack.tagName).toBe("DIV");
  expect(stack).toHaveAttribute("data-rittick-box");
  expect(stack).toHaveAttribute("data-rittick-stack", "column");
  expect(stack).toHaveAttribute("data-rittick-gap", "md");
  expect(stack).not.toHaveAttribute("data-rittick-wrap");
  expect(Array.from(stack.children, (element) => element.textContent)).toEqual(["First", "Second"]);
});

it("forwards the selected element, padding, native attributes, inline styles and ref", () => {
  const ref = createRef<HTMLElement>();
  render(
    <Stack
      as="nav"
      ref={ref}
      aria-label="Settings"
      direction="row"
      gap="lg"
      wrap
      padding="sm"
      className="settings"
      style={{ justifyContent: "center" }}
    >
      <a href="#account">Account</a>
    </Stack>,
  );

  const nav = screen.getByRole("navigation", { name: "Settings" });
  expect(ref.current).toBe(nav);
  expect(nav).toHaveAttribute("data-rittick-stack", "row");
  expect(nav).toHaveAttribute("data-rittick-wrap");
  expect(nav).toHaveAttribute("data-rittick-gap", "lg");
  expect(nav).toHaveAttribute("data-rittick-padding", "sm");
  expect(nav).toHaveClass("settings");
  expect(nav).toHaveStyle({ justifyContent: "center" });
  expect(within(nav).getByRole("link")).toHaveAttribute("href", "#account");
});

it("pins the convenience wrappers to their axes and forwards layout choices", () => {
  const horizontalRef = createRef<HTMLElement>();
  const verticalRef = createRef<HTMLDivElement>();
  render(
    <VStack ref={verticalRef} data-testid="vertical">
      <HStack as="section" ref={horizontalRef} aria-label="Actions" gap="none" wrap>
        <button type="button">Save</button>
      </HStack>
    </VStack>,
  );

  const vertical = screen.getByTestId("vertical");
  const horizontal = screen.getByRole("region", { name: "Actions" });
  expect(verticalRef.current).toBe(vertical);
  expect(vertical).toHaveAttribute("data-rittick-stack", "column");
  expect(horizontalRef.current).toBe(horizontal);
  expect(horizontal).toHaveAttribute("data-rittick-stack", "row");
  expect(horizontal).toHaveAttribute("data-rittick-gap", "none");
  expect(horizontal).toHaveAttribute("data-rittick-wrap");
  expect(vertical).toContainElement(horizontal);
});
