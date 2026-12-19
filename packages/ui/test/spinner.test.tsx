import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Spinner, ThemeProvider } from "../src/index.js";

describe("Spinner", () => {
  it("renders an indeterminate status with a consumer-provided label", () => {
    const ref = createRef<HTMLSpanElement>();
    render(<Spinner label=" Loading results " size="lg" ref={ref} className="indicator" />);
    const status = screen.getByRole("status", { name: "Loading results" });
    expect(status).toBe(ref.current);
    expect(status).toHaveClass("indicator");
    expect(status).toHaveAttribute("data-rittick-spinner", "lg");
    expect(status).not.toHaveAttribute("aria-hidden");
  });

  it("hides decorative spinners, including whitespace-only labels", () => {
    render(
      <>
        <Spinner data-testid="default" />
        <Spinner label=" " data-testid="blank" />
      </>,
    );
    expect(screen.queryByRole("status")).toBeNull();
    expect(screen.getByTestId("default")).toHaveAttribute("data-rittick-spinner", "md");
    expect(screen.getByTestId("default")).toHaveAttribute("aria-hidden", "true");
    expect(screen.getByTestId("blank")).toHaveAttribute("aria-hidden", "true");
  });

  it("renders its theme, motion preference and status on the server", () => {
    const html = renderToString(
      <ThemeProvider colorMode="dark" reducedMotion>
        <Spinner label="Loading" visualStyle="cyberpunk" />
      </ThemeProvider>,
    );
    expect(html).toContain('role="status" aria-label="Loading"');
    expect(html).toMatch(
      /<span[^>]*data-rittick-visual-style="cyberpunk"[^>]*data-rittick-motion-preference="reduce"/,
    );
    expect(html).toMatch(/<span[^>]*data-rittick-color-mode="dark"/);
  });
});
