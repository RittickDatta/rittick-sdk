import { render, screen } from "@testing-library/react";
import { createRef } from "react";
import { expect, it } from "vitest";
import { Flex, Grid } from "../src/index.js";

it("defaults Flex to a native row without spacing and forwards alignments and refs", () => {
  const ref = createRef<HTMLElement>();
  render(
    <Flex
      as="nav"
      ref={ref}
      aria-label="Actions"
      align="center"
      justify="space-between"
      className="actions"
    >
      <a href="#overview">Overview</a>
    </Flex>,
  );
  const nav = screen.getByRole("navigation", { name: "Actions" });
  expect(ref.current).toBe(nav);
  expect(nav).toHaveClass("actions");
  expect(nav).toHaveAttribute("data-rittick-stack", "row");
  expect(nav).toHaveAttribute("data-rittick-gap", "none");
  expect(nav).not.toHaveAttribute("data-rittick-wrap");
  expect(nav).toHaveStyle({ alignItems: "center", justifyContent: "space-between" });
});

it("keeps child order and allows layout props and consumer inline styles", () => {
  render(
    <Flex
      direction="column"
      gap="lg"
      wrap
      align="center"
      style={{ alignItems: "stretch" }}
      data-testid="flex"
    >
      <span>First</span>
      <span>Second</span>
    </Flex>,
  );
  const flex = screen.getByTestId("flex");
  expect(flex).toHaveAttribute("data-rittick-stack", "column");
  expect(flex).toHaveAttribute("data-rittick-gap", "lg");
  expect(flex).toHaveAttribute("data-rittick-wrap");
  expect(flex).toHaveStyle({ alignItems: "stretch" });
  expect(Array.from(flex.children, (child) => child.textContent)).toEqual(["First", "Second"]);
});

it("builds equal grid tracks for a count and accepts CSS tracks and item alignments", () => {
  const ref = createRef<HTMLElement>();
  const { rerender } = render(
    <Grid
      as="section"
      aria-label="Metrics"
      ref={ref}
      columns={3}
      rows="auto 1fr"
      gap="sm"
      align="stretch"
      justify="start"
    >
      <span>Activity</span>
    </Grid>,
  );
  const grid = screen.getByRole("region", { name: "Metrics" });
  expect(ref.current).toBe(grid);
  expect(grid).toHaveAttribute("data-rittick-gap", "sm");
  expect(grid).toHaveStyle({
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gridTemplateRows: "auto 1fr",
    alignItems: "stretch",
    justifyItems: "start",
  });

  rerender(
    <Grid as="section" aria-label="Metrics" columns="auto 1fr">
      Activity
    </Grid>,
  );
  expect(grid).toHaveStyle({ gridTemplateColumns: "auto 1fr" });
  rerender(
    <Grid as="section" aria-label="Metrics" columns={0}>
      Activity
    </Grid>,
  );
  expect(grid.style.gridTemplateColumns).toBe("");
  expect(grid).toHaveAttribute("data-rittick-gap", "none");
});
