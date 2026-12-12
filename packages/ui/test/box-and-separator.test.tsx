import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it } from "vitest";
import { Box, Separator, ThemeProvider } from "../src/index.js";

it("renders a neutral div by default and lets callers choose native landmarks", () => {
  const div = createRef<HTMLDivElement>();
  const section = createRef<HTMLElement>();
  render(
    <>
      <Box ref={div}>Content</Box>
      <Box
        as="section"
        ref={section}
        aria-label="Overview"
        padding="lg"
        className="example"
        style={{ padding: "2rem" }}
      >
        Summary
      </Box>
    </>,
  );

  expect(div.current).toBe(screen.getByText("Content"));
  expect(div.current?.tagName).toBe("DIV");
  expect(div.current).toHaveAttribute("data-rittick-padding", "none");
  const overview = screen.getByRole("region", { name: "Overview" });
  expect(section.current).toBe(overview);
  expect(overview.tagName).toBe("SECTION");
  expect(overview).toHaveAttribute("data-rittick-padding", "lg");
  expect(overview).toHaveClass("example");
  expect(overview).toHaveStyle({ padding: "2rem" });
});

it("uses a native horizontal separator by default and reflects vertical semantics", () => {
  const ref = createRef<HTMLHRElement>();
  render(
    <ThemeProvider colorMode="dark" semantic={{ border: "#aabbcc" }}>
      <Separator ref={ref} />
      <Separator orientation="vertical" aria-label="Columns" />
    </ThemeProvider>,
  );

  const horizontal = screen.getByRole("separator", { name: "" });
  const vertical = screen.getByRole("separator", { name: "Columns" });
  expect(ref.current).toBe(horizontal);
  expect(horizontal.tagName).toBe("HR");
  expect(horizontal).toHaveAttribute("data-rittick-separator", "horizontal");
  expect(horizontal).not.toHaveAttribute("aria-orientation");
  expect(vertical).toHaveAttribute("aria-orientation", "vertical");
  expect(vertical).toHaveAttribute("aria-label", "Columns");
  expect(vertical).toHaveAttribute("data-rittick-color-mode", "dark");
  expect(vertical.style.getPropertyValue("--rittick-border")).toBe("#aabbcc");
});

it("hides decorative separators from assistive technology without removing the line", () => {
  render(<Separator decorative orientation="vertical" data-testid="rule" />);
  expect(screen.queryByRole("separator")).toBeNull();
  const rule = screen.getByTestId("rule");
  expect(rule.tagName).toBe("HR");
  expect(rule).toHaveAttribute("aria-hidden", "true");
  expect(rule).toHaveAttribute("data-rittick-separator", "vertical");
  expect(rule).not.toHaveAttribute("aria-orientation");
});
