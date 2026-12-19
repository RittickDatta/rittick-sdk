import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  ThemeProvider,
} from "../src/index.js";
import type { DialogContentProps, DialogProps } from "../src/index.js";

function Example({ content, ...props }: DialogProps & { content?: DialogContentProps }) {
  return (
    <Dialog {...props}>
      <DialogTrigger>Open settings</DialogTrigger>
      <DialogContent {...content}>
        <DialogTitle>Settings</DialogTitle>
        <DialogDescription>Choose your preferences.</DialogDescription>
        <DialogClose>Close settings</DialogClose>
      </DialogContent>
    </Dialog>
  );
}

it("opens a named modal in the body and restores trigger focus on Escape", async () => {
  const onOpenChange = vi.fn();
  const { container } = render(<Example onOpenChange={onOpenChange} />);
  const trigger = screen.getByRole("button", { name: "Open settings" });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

  fireEvent.click(trigger);
  const dialog = screen.getByRole("dialog", { name: "Settings" });
  expect(dialog).toHaveAccessibleDescription("Choose your preferences.");
  expect(dialog).toHaveAttribute("aria-modal", "true");
  expect(container).not.toContainElement(dialog);
  expect(screen.getByRole("button", { name: "Close settings" })).toHaveFocus();

  fireEvent.keyDown(dialog, { key: "Escape" });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  await waitFor(() => expect(trigger).toHaveFocus());
  expect(onOpenChange.mock.calls).toEqual([[true], [false]]);
});

it("supports controlled state, a delayed custom host, and nested theme overrides", () => {
  const onOpenChange = vi.fn();
  const host = document.createElement("div");
  document.body.append(host);
  function Themed({ open, container }: { open: boolean; container: Element | null }) {
    return (
      <ThemeProvider colorMode="dark" brand={{ primary: "#123456" }}>
        <ThemeProvider reducedMotion visualStyle="neumorphism">
          <Example
            open={open}
            onOpenChange={onOpenChange}
            content={{ container, visualStyle: "cyberpunk", className: "custom" }}
          />
        </ThemeProvider>
      </ThemeProvider>
    );
  }
  const view = render(<Themed open container={null} />);
  try {
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    view.rerender(<Themed open container={host} />);
    const dialog = screen.getByRole("dialog", { name: "Settings" });
    expect(host).toContainElement(dialog);
    expect(dialog).toHaveClass("custom");
    expect(dialog).toHaveAttribute("data-rittick-color-mode", "dark");
    expect(dialog).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
    expect(dialog).toHaveAttribute("data-rittick-motion-preference", "reduce");
    expect(dialog.style.getPropertyValue("--rittick-primary")).toBe("#123456");
    fireEvent.click(screen.getByRole("button", { name: "Close settings" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(dialog).toBeInTheDocument();
    view.rerender(<Themed open={false} container={host} />);
    expect(dialog).not.toBeInTheDocument();
  } finally {
    view.unmount();
    host.remove();
  }
});

it("hydrates a default-open dialog without server-side portal markup", async () => {
  const container = document.createElement("div");
  const example = <Example defaultOpen />;
  const onRecoverableError = vi.fn();
  container.innerHTML = renderToString(example);
  document.body.append(container);
  expect(container).toHaveTextContent("Open settings");
  expect(container.querySelector('[role="dialog"]')).toBeNull();
  const root = hydrateRoot(container, example, { onRecoverableError });
  try {
    expect(await screen.findByRole("dialog", { name: "Settings" })).toBeInTheDocument();
    expect(onRecoverableError).not.toHaveBeenCalled();
  } finally {
    await act(() => root.unmount());
    container.remove();
  }
});
