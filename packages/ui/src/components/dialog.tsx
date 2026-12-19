import * as RadixDialog from "@radix-ui/react-dialog";
import type { ComponentProps } from "react";
import { ThemePortal } from "../theme/theme-portal.js";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";

export type DialogProps = Omit<ComponentProps<typeof RadixDialog.Root>, "modal" | "__scopeDialog">;

export function Dialog(props: DialogProps) {
  return <RadixDialog.Root {...props} modal />;
}

export {
  Close as DialogClose,
  Description as DialogDescription,
  Title as DialogTitle,
  Trigger as DialogTrigger,
} from "@radix-ui/react-dialog";

export type DialogContentProps = Omit<
  ComponentProps<typeof RadixDialog.Content>,
  "__scopeDialog" | "asChild" | "forceMount" | "role" | "aria-modal"
> & {
  readonly container?: Element | DocumentFragment | null;
  readonly visualStyle?: VisualStyle;
};

export function DialogContent({ container, visualStyle, style, ...props }: DialogContentProps) {
  const scope = useThemeScope(visualStyle);

  return (
    <ThemePortal container={container} visualStyle={visualStyle}>
      <RadixDialog.Overlay data-rittick-dialog-overlay />
      <RadixDialog.Content
        {...props}
        {...scope}
        aria-modal="true"
        data-rittick-dialog-content
        data-rittick-appearance="surface"
        style={{ ...scope.style, ...style }}
      />
    </ThemePortal>
  );
}
