import type { ReactElement } from "react";
import type { VisualStyle } from "../theme/theme-provider.js";
import { useThemeScope } from "../theme/theme-scope.js";
import { Box } from "./box.js";
import type { BoxElement, BoxProps } from "./box.js";
import { Heading } from "./heading.js";
import type { HeadingProps } from "./heading.js";
import { HStack, VStack } from "./stack.js";
import { Text } from "./text.js";
import type { TextProps } from "./text.js";

export type CardProps<Element extends BoxElement = "div"> = Omit<BoxProps<Element>, "padding"> & {
  readonly visualStyle?: VisualStyle;
};

export type CardHeaderProps = BoxProps;
export type CardTitleProps = HeadingProps;
export type CardDescriptionProps = TextProps;
export type CardContentProps = BoxProps;
export type CardFooterProps = BoxProps;

export function Card<Element extends BoxElement = "div">({
  visualStyle,
  style,
  ...boxProps
}: CardProps<Element>): ReactElement {
  const scope = useThemeScope(visualStyle);

  return (
    <Box<Element>
      {...(boxProps as BoxProps<Element>)}
      {...scope}
      data-rittick-card=""
      data-rittick-appearance="surface"
      style={{ ...scope.style, ...style }}
    />
  );
}

export function CardHeader(props: CardHeaderProps): ReactElement {
  return <VStack gap="none" {...props} />;
}

export function CardTitle(props: CardTitleProps): ReactElement {
  return <Heading size="sm" {...props} />;
}

export function CardDescription(props: CardDescriptionProps): ReactElement {
  return <Text size="sm" tone="muted" {...props} />;
}

export function CardContent(props: CardContentProps): ReactElement {
  return <Box {...props} />;
}

export function CardFooter(props: CardFooterProps): ReactElement {
  return <HStack gap="sm" wrap {...props} />;
}
