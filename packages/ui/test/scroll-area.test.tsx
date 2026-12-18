import { fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { ScrollArea } from "../src/index.js";

describe("ScrollArea", () => {
  it("renders a named, keyboard-focusable viewport and forwards its ref and events", () => {
    const ref = createRef<HTMLDivElement>();
    const onScroll = vi.fn();
    render(
      <ScrollArea aria-label="Recent activity" ref={ref} onScroll={onScroll}>
        <button>Open activity</button>
      </ScrollArea>,
    );

    const viewport = screen.getByRole("region", { name: "Recent activity" });
    expect(viewport).toBe(ref.current);
    expect(viewport).toHaveAttribute("tabindex", "0");
    expect(viewport).toHaveAttribute("data-rittick-scroll-area", "y");
    expect(viewport).toHaveAttribute("data-rittick-focus");
    expect(viewport).toContainElement(screen.getByRole("button", { name: "Open activity" }));
    fireEvent.scroll(viewport);
    expect(onScroll).toHaveBeenCalledOnce();
  });

  it("names a region from its heading and honors axis, role and tabIndex overrides", () => {
    const { rerender } = render(
      <ScrollArea aria-labelledby="activity" axis="x">
        <h2 id="activity">Activity</h2>
      </ScrollArea>,
    );
    expect(screen.getByRole("region", { name: "Activity" })).toHaveAttribute(
      "data-rittick-scroll-area",
      "x",
    );

    rerender(<ScrollArea aria-label="Activity" axis="both" role="group" tabIndex={-1} />);
    const viewport = screen.getByRole("group", { name: "Activity" });
    expect(viewport).toHaveAttribute("tabindex", "-1");
    expect(viewport).toHaveAttribute("data-rittick-scroll-area", "both");
  });

  it("avoids an unnamed landmark and renders the viewport on the server", () => {
    render(<ScrollArea>Updates</ScrollArea>);
    expect(screen.getByText("Updates")).not.toHaveAttribute("role");
    expect(renderToString(<ScrollArea aria-label="Updates" />)).toContain('role="region"');
  });
});
