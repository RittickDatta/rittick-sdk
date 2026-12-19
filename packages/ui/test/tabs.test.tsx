import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../src/index.js";

function Example({
  controlled,
  onValueChange,
}: {
  controlled?: boolean;
  onValueChange?: (value: string) => void;
}) {
  return (
    <Tabs
      {...(controlled ? { value: "first" } : { defaultValue: "first" })}
      {...(onValueChange ? { onValueChange } : {})}
    >
      <TabsList aria-label="Sections">
        <TabsTrigger value="first">First</TabsTrigger>
        <TabsTrigger value="disabled" disabled>
          Disabled
        </TabsTrigger>
        <TabsTrigger value="second">Second</TabsTrigger>
      </TabsList>
      <TabsContent value="first">First panel</TabsContent>
      <TabsContent value="second">Second panel</TabsContent>
    </Tabs>
  );
}

describe("Tabs", () => {
  it("associates the selected tab with its panel and supports pointer activation", () => {
    render(<Example />);
    const first = screen.getByRole("tab", { name: "First" });
    const second = screen.getByRole("tab", { name: "Second" });
    expect(screen.getByRole("tablist", { name: "Sections" })).toContainElement(first);
    expect(screen.getByRole("tab", { name: "Disabled" })).toBeDisabled();
    expect(first).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel", { name: "First" })).toHaveAttribute(
      "id",
      first.getAttribute("aria-controls"),
    );
    fireEvent.mouseDown(second, { button: 0 });
    expect(second).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel", { name: "Second" })).toHaveTextContent("Second panel");
  });

  it("reports a requested selection in controlled mode", () => {
    const onValueChange = vi.fn();
    render(<Example controlled onValueChange={onValueChange} />);
    fireEvent.mouseDown(screen.getByRole("tab", { name: "Second" }), { button: 0 });
    expect(onValueChange).toHaveBeenCalledWith("second");
    expect(screen.getByRole("tabpanel", { name: "First" })).toBeVisible();
  });
});
