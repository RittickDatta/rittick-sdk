// @vitest-environment node

import { renderToString } from "react-dom/server";
import { expect, it } from "vitest";
import {
  Avatar,
  AvatarGroup,
  Blockquote,
  Box,
  Button,
  ButtonGroup,
  Card,
  CardTitle,
  Checkbox,
  CheckboxGroup,
  Code,
  Container,
  Field,
  Fieldset,
  Flex,
  Grid,
  Heading,
  HStack,
  Icon,
  IconButton,
  Input,
  InputGroup,
  Kbd,
  Label,
  Link,
  NumberInput,
  PasswordInput,
  RadioGroup,
  RadioGroupItem,
  SearchInput,
  Separator,
  Spacer,
  Text,
  Switch,
  Textarea,
  ThemeProvider,
  ToggleButton,
  useTheme,
  useVisualStyle,
  VStack,
} from "../src/index.js";

import { ThemePortal } from "../src/theme/theme-portal.js";

it("renders a native checked switch and decorative track on the server", () => {
  const markup = renderToString(<Switch aria-label="Alerts" defaultChecked />);
  expect(markup).toMatch(/<input[^>]*type="checkbox"[^>]*role="switch"[^>]*checked=""/u);
  expect(markup).toContain('aria-hidden="true" data-rittick-switch-track=""');
});

it("renders a named form group and generated field associations on the server", () => {
  const markup = renderToString(
    <Fieldset legend="Contact">
      <Field label="Email" description="Use your work email." error="Enter an email.">
        {(props) => <input {...props} type="email" />}
      </Field>
    </Fieldset>,
  );

  expect(markup).toContain("<legend>Contact</legend>");
  const controlId = markup.match(/<label[^>]* for="([^"]+)"/u)?.[1];
  const description = markup.match(/aria-describedby="([^"]+)"/u)?.[1];
  expect(controlId).toBeTruthy();
  expect(markup).toContain(`<input id="${controlId}"`);
  expect(description?.split(" ")).toHaveLength(2);
  for (const id of description?.split(" ") ?? []) {
    expect(markup).toContain(`id="${id}"`);
  }
});

it("renders a native Input value, name, and style on the server", () => {
  const markup = renderToString(
    <ThemeProvider colorMode="dark" visualStyle="skeuomorphism">
      <Input name="displayName" defaultValue="Ada" readOnly />
    </ThemeProvider>,
  );
  expect(markup).toMatch(/^<input\b/u);
  expect(markup).toContain('type="text"');
  expect(markup).toContain('name="displayName"');
  expect(markup).toContain('value="Ada"');
  expect(markup).toContain('data-rittick-visual-style="skeuomorphism"');
  expect(markup).toContain('data-rittick-color-mode="dark"');
});

it("renders PasswordInput masked with a non-submitting visibility control on the server", () => {
  const markup = renderToString(<PasswordInput aria-label="Password" id="local-password" />);
  expect(markup).toMatch(/<input[^>]* type="password"/u);
  expect(markup).toMatch(/\bautocomplete="current-password"/iu);
  expect(markup).toMatch(/<button[^>]* type="button"/u);
  expect(markup).toContain('aria-controls="local-password"');
  expect(markup).toContain(">Show password</button>");
});

it("renders native search and multiline controls on the server", () => {
  const markup = renderToString(
    <>
      <SearchInput name="query" aria-label="Search projects" defaultValue="Atlas" />
      <Textarea name="notes" aria-label="Notes" defaultValue={"First\nSecond"} rows={3} />
    </>,
  );
  expect(markup).toMatch(/<input[^>]*type="search"/u);
  expect(markup).toContain('value="Atlas"');
  expect(markup).toMatch(/<textarea[^>]*rows="3"/u);
  expect(markup).toContain("First\nSecond</textarea>");
});

it("renders named input groups and native numeric constraints on the server", () => {
  const markup = renderToString(
    <InputGroup aria-label="Price controls" start="USD">
      <NumberInput name="price" min={1} max={3} step={0.5} defaultValue={2.5} />
    </InputGroup>,
  );
  expect(markup).toContain('role="group"');
  expect(markup).toContain(">USD</div>");
  expect(markup).toMatch(/<input[^>]*type="number"/u);
  for (const attribute of ['min="1"', 'max="3"', 'step="0.5"', 'value="2.5"']) {
    expect(markup).toContain(attribute);
  }
});

it("renders a native checkbox with inherited form name and mixed semantics on the server", () => {
  const markup = renderToString(
    <CheckboxGroup legend="Alerts" name="alerts">
      <Checkbox aria-label="Email" value="email" indeterminate />
    </CheckboxGroup>,
  );
  expect(markup).toContain("<legend>Alerts</legend>");
  expect(markup).toMatch(/<input[^>]*type="checkbox"[^>]*name="alerts"[^>]*value="email"/u);
  expect(markup).toContain('aria-checked="mixed"');
});

it("renders named native radios and the default selection on the server", () => {
  const markup = renderToString(
    <RadioGroup legend="Delivery" name="delivery" defaultValue="standard">
      <RadioGroupItem aria-label="Standard" value="standard" />
    </RadioGroup>,
  );
  expect(markup).toContain('role="radiogroup"');
  expect(markup).toContain("<legend>Delivery</legend>");
  expect(markup).toMatch(/<input[^>]*type="radio"[^>]*name="delivery"/u);
  expect(markup).toContain('checked=""');
  expect(markup).toContain('value="standard"');
});

it("renders named avatar fallback and group overflow on the server", () => {
  const html = renderToString(
    <AvatarGroup aria-label="Contributors" max={1}>
      <Avatar name="Ada Lovelace" src="/ada.png" />
      <Avatar name="Grace Hopper" />
    </AvatarGroup>,
  );
  expect(html).toContain('aria-label="Ada Lovelace"');
  expect(html).toContain(">AL<");
  expect(html).toContain('data-rittick-avatar-image="pending"');
  expect(html).toContain('aria-label="1 more person"');
  expect(html).not.toContain("Grace Hopper");
});

function Readout() {
  return <span>{`${useTheme().resolvedColorMode} ${useVisualStyle()}`}</span>;
}

it.each([
  ["light", "light"],
  ["dark", "dark"],
  ["system", "light"],
] as const)("renders %s as %s in Node", (colorMode, expectedMode) => {
  expect(
    renderToString(
      <ThemeProvider colorMode={colorMode}>
        <Readout />
      </ThemeProvider>,
    ),
  ).toBe(`<span>${expectedMode} claymorphism</span>`);
});

it("omits the portal from the server markup without browser globals", () => {
  expect(
    renderToString(
      <ThemeProvider colorMode="system">
        <Readout />
        <ThemePortal>Portal content</ThemePortal>
      </ThemeProvider>,
    ),
  ).toBe("<span>light claymorphism</span>");
});

it("renders native typography elements and style scopes without browser globals", () => {
  const markup = renderToString(
    <ThemeProvider colorMode="dark">
      <Heading as="h1">Heading</Heading>
      <Text as="span" tone="muted">
        Description
      </Text>
    </ThemeProvider>,
  );
  expect(markup).toMatch(/<h1 [^>]*data-rittick-typography="heading"[^>]*>Heading<\/h1>/u);
  expect(markup).toMatch(/<span [^>]*data-rittick-tone="muted"[^>]*>Description<\/span>/u);
  expect(markup).toContain('data-rittick-color-mode="dark"');
});

it("renders associated label and safe new-tab link attributes on the server", () => {
  const markup = renderToString(
    <>
      <Label htmlFor="email">Email</Label>
      <Link href="/docs" target="_blank">
        Docs
      </Link>
    </>,
  );
  expect(markup).toMatch(/<label [^>]*for="email"[^>]*>Email<\/label>/u);
  expect(markup).toMatch(/<a [^>]*href="\/docs"[^>]*rel="noopener"[^>]*>Docs<\/a>/u);
});

it("server-renders code, keyboard input and quotations with native semantics", () => {
  const markup = renderToString(
    <>
      <Code>{"<example>"}</Code>
      <Kbd>Enter</Kbd>
      <Blockquote cite="/source">Quotation</Blockquote>
    </>,
  );
  expect(markup).toMatch(/<code [^>]*>&lt;example&gt;<\/code>/u);
  expect(markup).toMatch(/<kbd [^>]*>Enter<\/kbd>/u);
  expect(markup).toMatch(/<blockquote [^>]*cite="\/source"[^>]*>Quotation<\/blockquote>/u);
});

it("server-renders a busy native button with its action label", () => {
  const markup = renderToString(<Button loading>Save</Button>);
  expect(markup).toMatch(/<button [^>]*type="button" disabled="" aria-busy="true"[^>]*>Save/u);
  expect(markup).toContain('<span aria-hidden="true" data-rittick-button-loading="">');
});

it("server-renders the icon action name and a decorative SVG", () => {
  const markup = renderToString(
    <IconButton
      aria-label="Add"
      icon={
        <Icon>
          <path d="M12 5v14" />
        </Icon>
      }
    />,
  );
  expect(markup).toMatch(/<button [^>]*aria-label="Add"[^>]*>/u);
  expect(markup).toMatch(/<svg [^>]*aria-hidden="true"[^>]*>/u);
});

it("server-renders the group name and initial pressed state", () => {
  const markup = renderToString(
    <ButtonGroup aria-label="Filters" orientation="vertical">
      <ToggleButton defaultPressed>Unread</ToggleButton>
    </ButtonGroup>,
  );
  expect(markup).toMatch(
    /<div [^>]*aria-label="Filters" role="group" data-rittick-button-group="vertical"/u,
  );
  expect(markup).toMatch(/<button [^>]*aria-pressed="true"[^>]*>Unread<\/button>/u);
});

it("server-renders the selected Box element and separator semantics", () => {
  const markup = renderToString(
    <Box as="section" aria-label="Overview">
      <Separator orientation="vertical" />
    </Box>,
  );
  expect(markup).toMatch(/^<section [^>]*aria-label="Overview"/u);
  expect(markup).toMatch(/<hr [^>]*aria-orientation="vertical"/u);
});

it("server-renders semantic stack elements with their respective axes", () => {
  const markup = renderToString(
    <VStack as="section" aria-label="Overview">
      <HStack gap="sm" wrap>
        Actions
      </HStack>
    </VStack>,
  );
  expect(markup).toMatch(/^<section [^>]*data-rittick-stack="column"/u);
  expect(markup).toMatch(
    /<div [^>]*data-rittick-stack="row"[^>]*data-rittick-gap="sm"[^>]*data-rittick-wrap=""[^>]*>Actions<\/div>/u,
  );
});

it("server-renders native layout elements and grid track definitions", () => {
  const markup = renderToString(
    <Flex as="section" aria-label="Overview">
      <Grid as="article" columns={2}>
        Metrics
      </Grid>
    </Flex>,
  );
  expect(markup).toMatch(/^<section [^>]*data-rittick-stack="row"/u);
  expect(markup).toMatch(
    /<article [^>]*data-rittick-grid=""[^>]*grid-template-columns:repeat\(2, minmax\(0, 1fr\)\)/u,
  );
});

it("server-renders the container element and a decorative fixed spacer", () => {
  const markup = renderToString(
    <Container as="main">
      <Spacer size="1rem" />
    </Container>,
  );
  expect(markup).toMatch(/^<main [^>]*data-rittick-container=""/u);
  expect(markup).toMatch(
    /<div aria-hidden="true" data-rittick-spacer="fixed" style="block-size:1rem"><\/div>/u,
  );
});

it("server-renders a semantic card and heading with a scoped surface", () => {
  const markup = renderToString(
    <Card as="article" aria-label="Workspace">
      <CardTitle>Workspace</CardTitle>
    </Card>,
  );
  expect(markup).toMatch(/^<article [^>]*data-rittick-appearance="surface"/u);
  expect(markup).toMatch(/<h2 [^>]*>Workspace<\/h2>/u);
});
