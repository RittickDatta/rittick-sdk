import { act, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { ThemeProvider, useTheme, useVisualStyle } from "../src/index.js";
import type { Theme, VisualStyle } from "../src/index.js";
import { semanticTokensByMode } from "../src/theme/color-modes.js";
import { defaultBrandTokens } from "../src/theme/tokens.js";

function ThemeReadout({ id, override }: { id: string; override?: VisualStyle }) {
  const theme = useTheme();
  const style = useVisualStyle(override);
  return <output data-testid={id}>{JSON.stringify({ theme, style })}</output>;
}

function readTheme(id: string): { theme: Theme; style: VisualStyle } {
  return JSON.parse(screen.getByTestId(id).textContent ?? "");
}

afterEach(() => vi.unstubAllGlobals());

it("uses light and Claymorphism outside a provider", () => {
  render(<ThemeReadout id="default" />);
  expect(readTheme("default")).toEqual({
    style: "claymorphism",
    theme: {
      colorMode: "light",
      resolvedColorMode: "light",
      visualStyle: "claymorphism",
      brand: defaultBrandTokens,
      semantic: semanticTokensByMode.light,
    },
  });
});

it("inherits independent token layers and applies visual overrides at the nearest scope", () => {
  render(
    <ThemeProvider
      colorMode="dark"
      visualStyle="glassmorphism"
      brand={{ primary: "#f000ff" }}
      semantic={{ focus: "#ffcc00" }}
      reducedMotion
    >
      <ThemeReadout id="parent" />
      <ThemeProvider brand={{ accent: "#00aa88" }}>
        <ThemeReadout id="inherited" />
        <ThemeProvider
          colorMode="light"
          visualStyle="cyberpunk"
          semantic={{ muted: "#222222" }}
          reducedMotion={false}
        >
          <ThemeReadout id="child" override="neubrutalism" />
        </ThemeProvider>
      </ThemeProvider>
      <ThemeReadout id="sibling" />
    </ThemeProvider>,
  );

  expect(readTheme("parent").theme).toMatchObject({
    resolvedColorMode: "dark",
    semantic: { ...semanticTokensByMode.dark, focus: "#ffcc00" },
    reducedMotion: true,
  });
  expect(readTheme("inherited")).toMatchObject({
    style: "glassmorphism",
    theme: {
      colorMode: "dark",
      brand: { ...defaultBrandTokens, primary: "#f000ff", accent: "#00aa88" },
      reducedMotion: true,
    },
  });
  expect(readTheme("child")).toEqual({
    style: "neubrutalism",
    theme: {
      colorMode: "light",
      resolvedColorMode: "light",
      visualStyle: "cyberpunk",
      brand: { ...defaultBrandTokens, primary: "#f000ff", accent: "#00aa88" },
      semantic: { ...semanticTokensByMode.light, focus: "#ffcc00", muted: "#222222" },
      reducedMotion: false,
    },
  });
  expect(readTheme("sibling")).toEqual(readTheme("parent"));
});

it("falls back to light when system mode is unavailable", () => {
  vi.stubGlobal("matchMedia", undefined);
  render(
    <ThemeProvider colorMode="system">
      <ThemeReadout id="system" />
    </ThemeProvider>,
  );
  expect(readTheme("system").theme.resolvedColorMode).toBe("light");
});

it("hydrates system mode deterministically, follows preference changes, and removes the listener", () => {
  let prefersDark = true;
  const mediaEvents = new EventTarget();
  const query = {
    get matches() {
      return prefersDark;
    },
    addEventListener: vi.fn(mediaEvents.addEventListener.bind(mediaEvents)),
    removeEventListener: vi.fn(mediaEvents.removeEventListener.bind(mediaEvents)),
  };
  const matchMedia = vi.fn(() => query);
  vi.stubGlobal("matchMedia", matchMedia);

  const tree = (
    <ThemeProvider colorMode="system">
      <ThemeReadout id="system" />
      <ThemeProvider colorMode="light">
        <ThemeReadout id="explicit" />
      </ThemeProvider>
    </ThemeProvider>
  );
  const container = document.createElement("div");
  document.body.append(container);
  container.innerHTML = renderToString(tree);
  expect(matchMedia).not.toHaveBeenCalled();
  expect(readTheme("system").theme.resolvedColorMode).toBe("light");

  const onRecoverableError = vi.fn();
  const { unmount } = render(tree, { container, hydrate: true, onRecoverableError });
  expect(onRecoverableError).not.toHaveBeenCalled();
  expect(matchMedia).toHaveBeenCalledWith("(prefers-color-scheme: dark)");
  expect(readTheme("system").theme.resolvedColorMode).toBe("dark");
  expect(readTheme("explicit").theme.resolvedColorMode).toBe("light");

  act(() => {
    prefersDark = false;
    mediaEvents.dispatchEvent(new Event("change"));
  });
  expect(readTheme("system").theme.resolvedColorMode).toBe("light");
  expect(query.addEventListener).toHaveBeenCalledTimes(1);
  unmount();
  expect(query.removeEventListener.mock.calls).toEqual(query.addEventListener.mock.calls);
});
