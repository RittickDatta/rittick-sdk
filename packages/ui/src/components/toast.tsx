import * as RadixToast from "@radix-ui/react-toast";
import type { ComponentProps, ReactNode } from "react";
import { ThemePortal } from "../theme/theme-portal.js";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export type ToasterProps = Pick<
  ComponentProps<typeof RadixToast.Provider>,
  "label" | "duration" | "swipeDirection" | "swipeThreshold"
> & {
  readonly children: ReactNode;
  readonly container?: Element | DocumentFragment | null;
  readonly viewportProps?: Omit<
    ComponentProps<typeof RadixToast.Viewport>,
    "__scopeToast" | "asChild" | "children"
  >;
};

export function Toaster({ children, container, viewportProps, ...props }: ToasterProps) {
  return (
    <RadixToast.Provider {...props}>
      {children}
      <ThemePortal container={container}>
        <RadixToast.Viewport {...viewportProps} data-rittick-toaster data-rittick-focus />
      </ThemePortal>
    </RadixToast.Provider>
  );
}

export type ToastProps = Omit<
  ComponentProps<typeof RadixToast.Root>,
  "__scopeToast" | "asChild" | "forceMount"
> & {
  readonly variant?: "info" | "success" | "warning" | "danger";
  readonly visualStyle?: VisualStyle;
};

export function Toast({
  variant = "info",
  visualStyle,
  style,
  type = "background",
  ...props
}: ToastProps) {
  const scope = useThemeScope(visualStyle);

  return (
    <RadixToast.Root
      {...props}
      {...scope}
      type={type}
      data-rittick-toast={variant}
      data-rittick-appearance="surface"
      data-rittick-focus
      style={{ ...scope.style, ...style }}
    />
  );
}

export { Title as ToastTitle, Description as ToastDescription } from "@radix-ui/react-toast";

export type ToastActionProps = Omit<ComponentProps<typeof RadixToast.Action>, "__scopeToast">;
export type ToastCloseProps = Omit<ComponentProps<typeof RadixToast.Close>, "__scopeToast">;

export function ToastAction(props: ToastActionProps) {
  return (
    <RadixToast.Action
      {...props}
      data-rittick-toast-control
      data-rittick-focus
      data-rittick-target
    />
  );
}

export function ToastClose(props: ToastCloseProps) {
  return (
    <RadixToast.Close
      {...props}
      data-rittick-toast-control
      data-rittick-focus
      data-rittick-target
    />
  );
}
