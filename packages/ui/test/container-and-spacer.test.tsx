import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it } from "vitest";
import { Container, Spacer } from "../src/index.js";

it("renders a native container with responsive gutters and a default maximum width", () => {
  render(<Container>Content</Container>);
  const container = screen.getByText("Content");
  expect(container.tagName).toBe("DIV");
  expect(container).toHaveAttribute("data-rittick-container");
  expect(container).toHaveStyle({ maxInlineSize: "64rem" });
});

it("supports semantic elements, optional gutters, full width, and native refs", () => {
  const ref = createRef<HTMLElement>();
  render(
    <Container as="main" maxWidth="full" gutters={false} ref={ref} className="layout">
      Main content
    </Container>,
  );
  const main = screen.getByRole("main");
  expect(ref.current).toBe(main);
  expect(main).toHaveClass("layout");
  expect(main).not.toHaveAttribute("data-rittick-container");
  expect(main).toHaveStyle({ maxInlineSize: "none" });
});

it("renders an empty, hidden spacer and supports flexible and fixed lengths", () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <>
      <Spacer data-testid="flexible" ref={ref} />
      <Spacer data-testid="block" size={12} />
      <Spacer data-testid="inline" size="1rem" axis="inline" />
      <Spacer data-testid="zero" size={0} />
    </>,
  );
  const flexible = screen.getByTestId("flexible");
  expect(flexible).toBe(ref.current);
  expect(flexible).toHaveAttribute("aria-hidden", "true");
  expect(flexible).toHaveAttribute("data-rittick-spacer", "flexible");
  expect(flexible).toBeEmptyDOMElement();
  expect(screen.getByTestId("block")).toHaveStyle({ blockSize: "12px" });
  expect(screen.getByTestId("inline")).toHaveStyle({ inlineSize: "1rem" });
  expect(screen.getByTestId("zero")).toHaveAttribute("data-rittick-spacer", "fixed");
});
