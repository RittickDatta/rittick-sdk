import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it } from "vitest";
import { Heading, Text, ThemeProvider } from "../src/index.js";

it("uses native paragraph and level-two heading defaults", () => {
  render(
    <>
      <Heading>Profile</Heading>
      <Text>Recent activity</Text>
    </>,
  );
  expect(screen.getByRole("heading", { level: 2, name: "Profile" })).toHaveAttribute(
    "data-rittick-size",
    "md",
  );
  expect(screen.getByText("Recent activity").tagName).toBe("P");
});

it("preserves native semantics and refs when appearance and tag are selected separately", () => {
  const headingRef = createRef<HTMLHeadingElement>();
  const textRef = createRef<HTMLElement>();

  render(
    <>
      <Heading as="h4" size="lg" ref={headingRef} id="history">
        History
      </Heading>
      <p>
        Last updated{" "}
        <Text as="span" ref={textRef} className="timestamp" aria-label="Monday" size="sm">
          today
        </Text>
      </p>
    </>,
  );

  const heading = screen.getByRole("heading", { level: 4, name: "History" });
  expect(heading).toHaveAttribute("id", "history");
  expect(heading).toHaveAttribute("data-rittick-size", "lg");
  expect(headingRef.current).toBe(heading);
  const text = screen.getByText("today");
  expect(text.tagName).toBe("SPAN");
  expect(text).toHaveClass("timestamp");
  expect(text).toHaveAttribute("aria-label", "Monday");
  expect(textRef.current).toBe(text);
});

it("keeps theme values independent of a component override and allows inline customization", () => {
  render(
    <ThemeProvider colorMode="dark" visualStyle="neubrutalism" brand={{ fontFamily: "Georgia" }}>
      <Heading visualStyle="cyberpunk" style={{ letterSpacing: "0.1em" }}>
        Settings
      </Heading>
      <Text tone="muted">Help</Text>
    </ThemeProvider>,
  );
  const heading = screen.getByRole("heading");
  const text = screen.getByText("Help");
  expect(heading).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
  expect(heading).toHaveStyle({ letterSpacing: "0.1em" });
  expect(heading.style.getPropertyValue("--rittick-font-family")).toBe("Georgia");
  expect(text).toHaveAttribute("data-rittick-visual-style", "neubrutalism");
  expect(text).toHaveAttribute("data-rittick-tone", "muted");
  expect(text.style.getPropertyValue("--rittick-muted")).toBe("#cbd5e1");
});
