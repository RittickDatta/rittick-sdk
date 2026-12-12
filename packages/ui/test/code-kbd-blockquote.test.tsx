import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it } from "vitest";
import { Blockquote, Code, Kbd, Text, ThemeProvider } from "../src/index.js";

it("renders native elements and supports inline and block composition", () => {
  render(
    <>
      <Text>
        Run <Code>npm test</Code> or press <Kbd>Ctrl</Kbd>.
      </Text>
      <Blockquote cite="https://example.com/source">
        <Text>Verify the behavior.</Text>
      </Blockquote>
    </>,
  );

  expect(screen.getByText("npm test").tagName).toBe("CODE");
  expect(screen.getByText("Ctrl").tagName).toBe("KBD");
  const quote = screen.getByRole("blockquote");
  expect(quote).toHaveAttribute("cite", "https://example.com/source");
  expect(quote).toContainElement(screen.getByText("Verify the behavior."));
});

it("forwards native refs, attributes, classes and styles", () => {
  const code = createRef<HTMLElement>();
  const kbd = createRef<HTMLElement>();
  const quote = createRef<HTMLQuoteElement>();
  render(
    <>
      <Code ref={code} id="command" className="example" style={{ fontWeight: 700 }}>
        Run
      </Code>
      <Kbd ref={kbd} title="Escape">
        Esc
      </Kbd>
      <Blockquote ref={quote} lang="en">
        Quote
      </Blockquote>
    </>,
  );

  expect(code.current).toBe(screen.getByText("Run"));
  expect(code.current).toHaveAttribute("id", "command");
  expect(code.current).toHaveClass("example");
  expect(code.current).toHaveStyle({ fontWeight: 700 });
  expect(kbd.current).toBe(screen.getByTitle("Escape"));
  expect(quote.current).toBe(screen.getByRole("blockquote"));
  expect(quote.current).toHaveAttribute("lang", "en");
});

it("keeps visual overrides local and projects brand and mode values", () => {
  render(
    <ThemeProvider
      brand={{ fontFamilyMono: "Consolas" }}
      colorMode="dark"
      visualStyle="glassmorphism"
    >
      <Code visualStyle="claymorphism">command</Code>
      <Kbd visualStyle="neubrutalism">Enter</Kbd>
      <Blockquote>Quote</Blockquote>
    </ThemeProvider>,
  );

  expect(screen.getByText("command")).toHaveAttribute("data-rittick-visual-style", "claymorphism");
  expect(screen.getByText("Enter")).toHaveAttribute("data-rittick-visual-style", "neubrutalism");
  expect(screen.getByText("Enter").style.getPropertyValue("--rittick-font-family-mono")).toBe(
    "Consolas",
  );
  const quote = screen.getByRole("blockquote");
  expect(quote).toHaveAttribute("data-rittick-visual-style", "glassmorphism");
  expect(quote).toHaveAttribute("data-rittick-color-mode", "dark");
});
