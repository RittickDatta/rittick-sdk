import { act, render, screen } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { expect, it, vi } from "vitest";
import { ThemeProvider, useVisualStyle } from "../src/index.js";
import type { VisualStyle } from "../src/index.js";
import { ThemePortal } from "../src/theme/theme-portal.js";
import { useThemeScope } from "../src/theme/theme-scope.js";

function Sample({ name, visualStyle }: { name: string; visualStyle?: VisualStyle }) {
  return (
    <button type="button" {...useThemeScope(visualStyle)} data-rittick-appearance="control">
      {name}
    </button>
  );
}

function Readout() {
  return <span>{useVisualStyle()}</span>;
}

it("applies overrides only to their component and carries independent nested theme values", () => {
  render(
    <>
      <Sample name="Default" />
      <ThemeProvider visualStyle="glassmorphism" colorMode="dark" brand={{ primary: "#123456" }}>
        <ThemeProvider semantic={{ danger: "#fedcba" }} reducedMotion>
          <Sample name="Override" visualStyle="cyberpunk" />
          <Sample name="Inherited" />
          <ThemeProvider visualStyle="neubrutalism">
            <Sample name="Nearest" />
          </ThemeProvider>
        </ThemeProvider>
      </ThemeProvider>
    </>,
  );

  const namesAndStyles = [
    ["Default", "claymorphism"],
    ["Override", "cyberpunk"],
    ["Inherited", "glassmorphism"],
    ["Nearest", "neubrutalism"],
  ] as const;
  for (const [name, style] of namesAndStyles) {
    const sample = screen.getByRole("button", { name });
    expect(sample).toHaveAttribute("data-rittick-visual-style", style);
    if (name === "Default") continue;
    expect(sample).toHaveAttribute("data-rittick-color-mode", "dark");
    expect(sample).toHaveAttribute("data-rittick-motion-preference", "reduce");
    expect(sample).toHaveStyle({ colorScheme: "dark" });
    expect(sample.style.getPropertyValue("--rittick-primary")).toBe("#123456");
    expect(sample.style.getPropertyValue("--rittick-danger")).toBe("#fedcba");
  }
});

it("uses the body by default and updates portaled scope without remounting its content", () => {
  function Example({ dark }: { dark: boolean }) {
    return (
      <ThemeProvider colorMode={dark ? "dark" : "light"} visualStyle="glassmorphism">
        <ThemePortal visualStyle="skeuomorphism">
          <button type="button">Focusable</button>
          <Readout />
        </ThemePortal>
      </ThemeProvider>
    );
  }
  const { container, rerender, unmount } = render(<Example dark={false} />);
  const button = screen.getByRole("button", { name: "Focusable" });
  const scope = button.parentElement;
  expect(container).not.toContainElement(button);
  expect(scope?.parentElement).toBe(document.body);
  expect(scope).toHaveAttribute("data-rittick-visual-style", "skeuomorphism");
  expect(scope).toHaveAttribute("data-rittick-motion-preference", "system");
  expect(scope).toHaveAttribute("data-rittick-color-mode", "light");
  expect(screen.getByText("glassmorphism")).toBeInTheDocument();

  button.focus();
  rerender(<Example dark />);
  expect(screen.getByRole("button", { name: "Focusable" })).toBe(button);
  expect(button).toHaveFocus();
  expect(scope).toHaveAttribute("data-rittick-color-mode", "dark");
  expect(scope?.style.getPropertyValue("--rittick-background")).toBe("#0f172a");
  unmount();
  expect(scope).not.toBeInTheDocument();
});

it("waits for a custom host and restores the nested theme inside a conflicting scope", () => {
  const host = document.createElement("aside");
  host.style.setProperty("--rittick-primary", "#ffffff");
  host.setAttribute("data-rittick-motion-preference", "reduce");

  function Example({ container }: { container: Element | null }) {
    return (
      <ThemeProvider visualStyle="glassmorphism" brand={{ primary: "#123456" }} colorMode="dark">
        <ThemeProvider
          visualStyle="neumorphism"
          semantic={{ focus: "#fedcba" }}
          reducedMotion={false}
        >
          <ThemePortal container={container}>
            <Readout />
          </ThemePortal>
        </ThemeProvider>
      </ThemeProvider>
    );
  }

  const { rerender, unmount } = render(<Example container={null} />);
  expect(screen.queryByText("neumorphism")).toBeNull();
  rerender(<Example container={host} />);
  const scope = host.firstElementChild as HTMLElement;
  expect(scope).toHaveTextContent("neumorphism");
  expect(scope).toHaveAttribute("data-rittick-visual-style", "neumorphism");
  expect(scope).toHaveAttribute("data-rittick-color-mode", "dark");
  expect(scope).toHaveAttribute("data-rittick-motion-preference", "full");
  expect(scope.style.getPropertyValue("--rittick-primary")).toBe("#123456");
  expect(scope.style.getPropertyValue("--rittick-focus")).toBe("#fedcba");
  expect(host.style.getPropertyValue("--rittick-primary")).toBe("#ffffff");
  expect(host).toHaveAttribute("data-rittick-motion-preference", "reduce");
  unmount();
  expect(host).toBeEmptyDOMElement();
});

it("hydrates the server shell before mounting a themed portal", async () => {
  const app = (
    <ThemeProvider colorMode="dark" visualStyle="neubrutalism">
      <span>Server shell</span>
      <ThemePortal>
        <Readout />
      </ThemePortal>
    </ThemeProvider>
  );
  const host = document.createElement("div");
  host.innerHTML = renderToString(app);
  expect(host.innerHTML).toBe("<span>Server shell</span>");
  const onRecoverableError = vi.fn();
  const root = hydrateRoot(host, app, { onRecoverableError });
  try {
    await act(async () => {});
    const readout = await screen.findByText("neubrutalism");
    expect(readout.parentElement).toHaveAttribute("data-rittick-color-mode", "dark");
    expect(host).not.toContainElement(readout);
    expect(onRecoverableError).not.toHaveBeenCalled();
  } finally {
    act(() => root.unmount());
  }
});
