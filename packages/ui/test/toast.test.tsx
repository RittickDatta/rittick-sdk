import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import {
  ThemeProvider,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  Toaster,
  ToastTitle,
} from "../src/index.js";
import type { ToastProps } from "../src/index.js";

function Example(props: ToastProps) {
  return (
    <Toast {...props}>
      <ToastTitle>Draft saved</ToastTitle>
      <ToastDescription>Your changes are ready.</ToastDescription>
      <ToastClose>Dismiss</ToastClose>
    </Toast>
  );
}

it("stacks notifications in a body portal and dismisses them independently", () => {
  const view = render(
    <Toaster duration={Infinity}>
      <Example defaultOpen />
      <Toast defaultOpen variant="warning">
        <ToastTitle>Storage almost full</ToastTitle>
      </Toast>
    </Toaster>,
  );
  const region = screen.getByRole("region", { name: "Notifications (F8)" });
  expect(view.container).not.toContainElement(region);
  expect(region).toHaveTextContent("Draft saved");
  expect(region).toHaveTextContent("Storage almost full");
  fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
  expect(region).not.toHaveTextContent("Draft saved");
  expect(region).toHaveTextContent("Storage almost full");
});

it("requests dismissal on action and leaves controlled state to the caller", () => {
  const onOpenChange = vi.fn();
  const onUndo = vi.fn();

  function Controlled({ open }: { open: boolean }) {
    return (
      <Toaster>
        <Toast open={open} duration={Infinity} onOpenChange={onOpenChange}>
          <ToastAction altText="Undo from the editing history" onClick={onUndo}>
            Undo
          </ToastAction>
        </Toast>
      </Toaster>
    );
  }

  const view = render(<Controlled open />);
  const action = screen.getByRole("button", { name: "Undo" });
  fireEvent.click(action);
  expect(onUndo).toHaveBeenCalledOnce();
  expect(onOpenChange.mock.calls).toEqual([[false]]);
  expect(action).toBeInTheDocument();
  view.rerender(<Controlled open={false} />);
  expect(action).not.toBeInTheDocument();
});

it("pauses automatic dismissal on pointer entry and resumes the remaining time", () => {
  vi.useFakeTimers();
  try {
    const view = render(
      <Toaster duration={100}>
        <Example defaultOpen />
      </Toaster>,
    );
    const region = screen.getByRole("region");
    act(() => vi.advanceTimersByTime(50));
    fireEvent.pointerMove(region);
    act(() => vi.advanceTimersByTime(200));
    expect(region).toHaveTextContent("Draft saved");
    fireEvent.pointerLeave(region);
    act(() => vi.advanceTimersByTime(49));
    expect(region).toHaveTextContent("Draft saved");
    act(() => vi.advanceTimersByTime(1));
    expect(region).not.toHaveTextContent("Draft saved");
    view.unmount();
  } finally {
    vi.useRealTimers();
  }
});

it("preserves nested theme and per-toast overrides in a delayed custom host", () => {
  const host = document.body.appendChild(document.createElement("div"));
  function Themed({ container }: { container: Element | null }) {
    return (
      <ThemeProvider colorMode="dark" brand={{ primary: "#123456" }}>
        <Toaster container={container} duration={Infinity}>
          <ThemeProvider visualStyle="neumorphism" reducedMotion>
            <Example defaultOpen variant="success" visualStyle="cyberpunk" />
          </ThemeProvider>
        </Toaster>
      </ThemeProvider>
    );
  }
  const view = render(<Themed container={null} />);
  try {
    expect(screen.queryByRole("region")).not.toBeInTheDocument();
    view.rerender(<Themed container={host} />);
    const toast = host.querySelector<HTMLElement>('[data-rittick-toast="success"]');
    expect(toast).toHaveTextContent("Draft saved");
    expect(toast).toHaveAttribute("data-rittick-color-mode", "dark");
    expect(toast).toHaveAttribute("data-rittick-visual-style", "cyberpunk");
    expect(toast).toHaveAttribute("data-rittick-motion-preference", "reduce");
    expect(toast?.style.getPropertyValue("--rittick-primary")).toBe("#123456");
  } finally {
    view.unmount();
    host.remove();
  }
});

it("hydrates an initially open notification without server portal markup", async () => {
  const container = document.body.appendChild(document.createElement("div"));
  const example = (
    <Toaster duration={Infinity}>
      <Example defaultOpen />
      <button>Save</button>
    </Toaster>
  );
  container.innerHTML = renderToString(example);
  expect(container).toHaveTextContent("Save");
  expect(container).not.toHaveTextContent("Draft saved");
  const onRecoverableError = vi.fn();
  const root = hydrateRoot(container, example, { onRecoverableError });
  try {
    const region = await screen.findByRole("region");
    expect(await within(region).findByText("Draft saved")).toBeInTheDocument();
    expect(onRecoverableError).not.toHaveBeenCalled();
  } finally {
    await act(() => root.unmount());
    container.remove();
  }
});
