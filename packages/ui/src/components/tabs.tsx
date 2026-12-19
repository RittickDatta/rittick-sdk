import * as RadixTabs from "@radix-ui/react-tabs";
import type { ComponentProps } from "react";
import { useThemeScope } from "../theme/theme-scope.js";
import type { VisualStyle } from "../theme/theme-provider.js";

export type TabsProps = Omit<ComponentProps<typeof RadixTabs.Root>, "__scopeTabs" | "asChild"> & {
  readonly visualStyle?: VisualStyle;
};

export function Tabs({ visualStyle, style, ...props }: TabsProps) {
  const scope = useThemeScope(visualStyle);

  return (
    <RadixTabs.Root
      {...props}
      {...scope}
      data-rittick-appearance="surface"
      style={{ ...scope.style, ...style }}
    />
  );
}

export type TabsListProps = Omit<ComponentProps<typeof RadixTabs.List>, "__scopeTabs" | "asChild">;

export function TabsList(props: TabsListProps) {
  return <RadixTabs.List {...props} data-rittick-tabs-list />;
}

export type TabsTriggerProps = Omit<
  ComponentProps<typeof RadixTabs.Trigger>,
  "__scopeTabs" | "asChild"
>;

export function TabsTrigger(props: TabsTriggerProps) {
  return (
    <RadixTabs.Trigger
      {...props}
      data-rittick-tabs-trigger
      data-rittick-focus
      data-rittick-target
    />
  );
}

export type TabsContentProps = Omit<
  ComponentProps<typeof RadixTabs.Content>,
  "__scopeTabs" | "asChild" | "forceMount"
>;

export function TabsContent(props: TabsContentProps) {
  return <RadixTabs.Content {...props} data-rittick-tabs-content data-rittick-focus />;
}
