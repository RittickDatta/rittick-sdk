import { render, screen, within } from "@testing-library/react";
import { createRef } from "react";
import { expect, it } from "vitest";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ThemeProvider,
} from "../src/index.js";

it("composes optional parts with native semantics, attributes, and refs", () => {
  const ref = createRef<HTMLElement>();
  render(
    <Card as="article" ref={ref} aria-labelledby="title" className="summary">
      <CardHeader>
        <CardTitle id="title" as="h3">
          Workspace
        </CardTitle>
        <CardDescription>Team subscription</CardDescription>
      </CardHeader>
      <CardContent>8 seats in use</CardContent>
      <CardFooter>
        <Button>Manage</Button>
      </CardFooter>
    </Card>,
  );

  const card = screen.getByRole("article", { name: "Workspace" });
  expect(ref.current).toBe(card);
  expect(card).toHaveClass("summary");
  expect(card).toHaveAttribute("data-rittick-appearance", "surface");
  expect(within(card).getByRole("heading", { level: 3 })).toHaveTextContent("Workspace");
  expect(within(card).getByText("Team subscription")).toHaveAttribute("data-rittick-tone", "muted");
  expect(within(card).getByRole("button", { name: "Manage" })).toBeEnabled();
});

it("applies a surface style override locally and supports a card without header or footer", () => {
  render(
    <ThemeProvider visualStyle="glassmorphism" colorMode="dark">
      <Card visualStyle="neubrutalism" data-testid="card" style={{ padding: "2rem" }}>
        <CardContent>
          <Button>Manage</Button>
        </CardContent>
      </Card>
    </ThemeProvider>,
  );

  const card = screen.getByTestId("card");
  expect(card.tagName).toBe("DIV");
  expect(card).toHaveAttribute("data-rittick-visual-style", "neubrutalism");
  expect(card).toHaveAttribute("data-rittick-color-mode", "dark");
  expect(card).toHaveStyle({ padding: "2rem" });
  expect(screen.queryByRole("heading")).toBeNull();
  expect(screen.getByRole("button")).toHaveAttribute("data-rittick-visual-style", "glassmorphism");
});
