import { useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import type { VisualStyle } from "./theme-provider.js";
import { useThemeScope } from "./theme-scope.js";

interface ThemePortalProps {
  readonly children: ReactNode;
  readonly container?: Element | DocumentFragment | null | undefined;
  readonly visualStyle?: VisualStyle | undefined;
}

function subscribe() {
  return () => {};
}

export function ThemePortal({ children, container, visualStyle }: ThemePortalProps) {
  const scope = useThemeScope(visualStyle);
  // React does not support rendering a portal on the server. The hydration snapshot
  // matches the server, and subsequent renders can use the actual portal host.
  const canPortal = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  if (!canPortal) return null;

  const host = container === undefined ? document.body : container;
  return host
    ? createPortal(
        <div {...scope} data-rittick-theme style={{ ...scope.style, display: "contents" }}>
          {children}
        </div>,
        host,
      )
    : null;
}
