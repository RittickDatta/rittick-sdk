import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Alert, ThemeProvider } from "../src/index.js";

test("renders inline content without adding a live announcement by default", () => {
  render(<Alert className="notice">Maintenance tonight</Alert>);
  expect(screen.getByText("Maintenance tonight")).toHaveClass("notice");
  expect(screen.getByText("Maintenance tonight")).toHaveAttribute("data-rittick-alert", "info");
  expect(screen.queryByRole("alert")).toBeNull();
  expect(screen.queryByRole("status")).toBeNull();
});

test("forwards announcements, refs and style overrides in a theme", () => {
  const ref = createRef<HTMLDivElement>();
  render(
    <ThemeProvider visualStyle="glassmorphism" colorMode="dark">
      <Alert ref={ref} tone="danger" role="alert" visualStyle="cyberpunk" style={{ margin: 0 }}>
        Error: Save failed.
      </Alert>
    </ThemeProvider>,
  );
  const alert = screen.getByRole("alert");
  expect(alert).toBe(ref.current);
  expect(alert).toHaveAttribute("data-rittick-alert", "danger");
  expect(alert).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
  expect(alert).toHaveStyle({ margin: "0px" });
});

test("renders a polite status on the server", () => {
  const html = renderToString(
    <Alert tone="success" role="status">
      Changes saved.
    </Alert>,
  );
  expect(html).toContain('role="status"');
  expect(html).toContain('data-rittick-alert="success"');
  expect(html).toContain("Changes saved.");
});
