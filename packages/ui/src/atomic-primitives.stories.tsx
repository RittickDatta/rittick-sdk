import type { Meta, StoryObj } from "@storybook/react-vite";
import { useId } from "react";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import {
  AspectRatio,
  Avatar,
  AvatarGroup,
  Blockquote,
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Code,
  Container,
  Flex,
  Grid,
  Heading,
  HStack,
  Icon,
  IconButton,
  Image,
  Kbd,
  Label,
  Link,
  ScrollArea,
  Separator,
  Spacer,
  Stack,
  Text,
  ToggleButton,
  VStack,
} from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const thumbnail =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160"><rect width="320" height="160" fill="#21445a"/><circle cx="224" cy="62" r="36" fill="#f1ba60"/><path d="M0 160 116 51l110 109z" fill="#4e887f"/></svg>',
  );

function AtomicPrimitivesExample() {
  const inputId = useId();
  const detailsId = useId();

  return (
    <Container gutters={false} data-testid="container">
      <Stack gap="sm" data-testid="stack">
        <Box as="section" aria-label="Release notes" data-testid="box">
          <Heading as="h3" size="sm" id={detailsId}>
            Project Atlas
          </Heading>
          <Text size="sm">
            Run <Code>npm test</Code> and press <Kbd>Enter</Kbd>.
          </Text>
          <Blockquote>
            <Text size="sm">Keep each release small.</Text>
          </Blockquote>
        </Box>
        <VStack gap="sm" data-testid="vstack">
          <Label htmlFor={inputId}>Release name</Label>
          <input id={inputId} defaultValue="Atlas" style={{ minInlineSize: 0 }} />
        </VStack>
        <ButtonGroup aria-label="Release actions">
          <Button size="sm">Publish</Button>
          <ToggleButton size="sm" variant="outline">
            Pin
          </ToggleButton>
          <IconButton
            aria-label="Add release"
            size="sm"
            icon={
              <Icon>
                <path d="M12 5v14M5 12h14" />
              </Icon>
            }
          />
        </ButtonGroup>
        <Separator />
        <Card aria-label="Release summary" as="article">
          <CardHeader data-testid="card-header">
            <CardTitle as="h4">Summary</CardTitle>
            <CardDescription>Changes in this release</CardDescription>
          </CardHeader>
          <CardContent data-testid="card-content">
            <Grid columns={2} gap="sm" data-testid="grid">
              <Text size="sm">2 fixes</Text>
              <Text size="sm">1 feature</Text>
            </Grid>
          </CardContent>
          <CardFooter data-testid="card-footer">
            <Link href={`#${detailsId}`}>Release details</Link>
          </CardFooter>
        </Card>
        <HStack wrap data-testid="hstack">
          <AvatarGroup aria-label="Contributors" max={1}>
            <Avatar name="Ada Lovelace" size="sm" />
            <Avatar name="Grace Hopper" size="sm" />
          </AvatarGroup>
        </HStack>
        <Flex align="center" data-testid="flex">
          <Text size="sm">Release artwork</Text>
          <Spacer />
          <Icon label="Preview available">
            <path d="m5 12 4 4L19 6" />
          </Icon>
        </Flex>
        <AspectRatio ratio={2}>
          <Image alt="Sun above a mountain" src={thumbnail} width={320} height={160} />
        </AspectRatio>
        <ScrollArea aria-label="Change log" style={{ maxBlockSize: "3rem" }}>
          <VStack gap="sm">
            <Text size="sm">Updated the release guide</Text>
            <Text size="sm">Added package checks</Text>
            <Text size="sm">Verified public exports</Text>
          </VStack>
        </ScrollArea>
      </Stack>
    </Container>
  );
}

const meta = {
  title: "Development/Atomic Primitives",
  argTypes: { colorMode: { control: "radio", options: ["light", "dark"] } },
  render: ({ colorMode }) => (
    <VisualStyleShowcase colorMode={colorMode} renderExample={() => <AtomicPrimitivesExample />} />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
