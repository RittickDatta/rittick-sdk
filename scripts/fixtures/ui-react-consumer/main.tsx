import {
  Alert,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Toast,
  ToastClose,
  ToastTitle,
  Toaster,
  Spinner,
  Blockquote,
  Box,
  Button,
  ButtonGroup,
  AspectRatio,
  Avatar,
  AvatarGroup,
  Image,
  ScrollArea,
  SearchInput,
  Select,
  Card,
  CardContent,
  CardTitle,
  Checkbox,
  CheckboxGroup,
  Code,
  Combobox,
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
  MultiSelect,
  NumberInput,
  OTPInput,
  TagInput,
  PasswordInput,
  RadioGroup,
  RadioGroupItem,
  RangeSlider,
  RatingInput,
  SegmentedControl,
  Separator,
  Spacer,
  Stack,
  Text,
  Switch,
  Textarea,
  ThemeProvider,
  ToggleButton,
  useTheme,
  useVisualStyle,
  VStack,
} from "@rittick/ui";
import type { ResolvedColorMode, VisualStyle } from "@rittick/ui";
import "@rittick/ui/styles.css";
import { useState } from "react";
import type { CSSProperties } from "react";
import { createRoot } from "react-dom/client";

const styles: readonly VisualStyle[] = [
  "claymorphism",
  "neumorphism",
  "skeuomorphism",
  "glassmorphism",
  "cyberpunk",
  "neubrutalism",
];

function StyleReadout() {
  return <Text tone="muted">Nested style: {useVisualStyle()}</Text>;
}

function ThemeExample({ onToggle }: { onToggle: () => void }) {
  const { brand, resolvedColorMode, semantic, visualStyle } = useTheme();
  const variables: CSSProperties & Record<`--rittick-${string}`, string> = {
    "--rittick-background": semantic.background,
    "--rittick-foreground": semantic.foreground,
    "--rittick-font-family": brand.fontFamily,
    "--rittick-focus": semantic.focus,
    "--rittick-primary": brand.primary,
    "--rittick-accent": brand.accent,
    "--rittick-surface": semantic.surface,
    "--rittick-border": semantic.border,
    "--rittick-muted": semantic.muted,
    "--rittick-danger": semantic.danger,
  };

  return (
    <main data-rittick-theme data-rittick-container style={variables}>
      <Heading as="h1" size="lg" visualStyle="cyberpunk">
        Packed UI consumer
      </Heading>
      <output aria-label="Color mode">{resolvedColorMode}</output>
      <Text>Default style: {visualStyle}</Text>
      <ThemeProvider visualStyle="glassmorphism">
        <StyleReadout />
      </ThemeProvider>
      <button type="button" data-rittick-focus data-rittick-target onClick={onToggle}>
        Toggle color mode
      </button>
      {styles.map((style) => (
        <Button key={style} visualStyle={style} data-testid="style-sample">
          {style}
        </Button>
      ))}
      <Button loading visualStyle="cyberpunk">
        Saving
      </Button>
      <Label htmlFor="email-field">Email</Label>
      <input
        id="email-field"
        type="email"
        data-rittick-appearance="field"
        data-rittick-visual-style="glassmorphism"
        aria-invalid="true"
      />
      <Link href="#email-field">Jump to email</Link>
      <Text>
        <Code>this-is-a-long-inline-token-that-must-wrap-in-a-narrow-consumer</Code>{" "}
        <Kbd visualStyle="neubrutalism">Enter</Kbd>
      </Text>
      <Blockquote cite="/source" visualStyle="cyberpunk">
        A quoted example
      </Blockquote>
      <IconButton
        aria-label="Add item"
        icon={
          <Icon>
            <path d="M12 5v14M5 12h14" />
          </Icon>
        }
      />
      <IconButton
        aria-label="Adding item"
        loading
        icon={
          <Icon>
            <path d="M12 5v14M5 12h14" />
          </Icon>
        }
      />
      <ButtonGroup aria-label="Filters" orientation="vertical">
        <ToggleButton defaultPressed>Unread</ToggleButton>
        <ToggleButton>Starred</ToggleButton>
      </ButtonGroup>
      <Box as="section" aria-label="Storage summary" padding="md">
        <Text>Storage</Text>
        <Separator />
        <Box style={{ display: "flex", gap: "0.5rem" }}>
          <Text as="span">5 GB</Text>
          <Separator orientation="vertical" decorative />
          <Text as="span">10 GB</Text>
        </Box>
      </Box>
      <VStack as="section" aria-label="Workspace layout" gap="lg">
        <Text>Workspace</Text>
        <HStack
          role="group"
          aria-label="Workspace indicators"
          gap="sm"
          wrap
          style={{ maxWidth: "8rem" }}
        >
          <Text as="span">Data ready</Text>
          <Text as="span">Sync complete</Text>
        </HStack>
        <Stack direction="row" gap="none">
          Team activity
        </Stack>
      </VStack>
      <Flex
        as="section"
        aria-label="Flex and grid layout"
        direction="column"
        gap="sm"
        align="stretch"
      >
        <Grid as="section" aria-label="Project counts" columns={2} gap="sm" justify="center">
          <Text>Open</Text>
          <Text>Completed</Text>
        </Grid>
      </Flex>
      <Container as="section" aria-label="Container layout" maxWidth="sm">
        <Spacer size={12} />
        <Flex>
          <Text>First</Text>
          <Spacer />
          <Text>Last</Text>
        </Flex>
      </Container>
      <Card as="article" aria-labelledby="plan-title" visualStyle="glassmorphism">
        <CardTitle id="plan-title">Plan overview</CardTitle>
        <CardContent>8 seats in use</CardContent>
      </Card>
      <AvatarGroup aria-label="Contributors" max={2}>
        <Avatar
          name="Ada Lovelace"
          src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"
        />
        <Avatar name="Grace Hopper" src="data:image/png,invalid" />
        <Avatar name="Katherine Johnson" />
      </AvatarGroup>
      <AspectRatio ratio={2} id="consumer-media" style={{ maxWidth: 400 }}>
        <Image
          alt="Responsive sample"
          src="data:image/png,invalid"
          srcSet="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7 1x"
          width={400}
          height={200}
          fit="contain"
        />
      </AspectRatio>
      <ScrollArea aria-label="Activity log" style={{ maxBlockSize: 64 }}>
        <div style={{ minBlockSize: 200 }}>
          <Text>Subscription renewed</Text>
        </div>
      </ScrollArea>
      <form aria-label="Contact preferences">
        <Fieldset legend="Contact details">
          <Field
            label="Work email"
            description="Use your work address."
            error="Enter an email."
            required
          >
            {(props) => (
              <Input {...props} name="workEmail" type="email" visualStyle="neubrutalism" />
            )}
          </Field>
        </Fieldset>
      </form>
      <form aria-label="Account security">
        <Field label="New password" required>
          {(props) => <PasswordInput {...props} name="newPassword" autoComplete="new-password" />}
        </Field>
      </form>
      <form aria-label="Project tools">
        <Field label="Search projects">{(props) => <SearchInput {...props} name="query" />}</Field>
        <Field label="Project notes">
          {(props) => <Textarea {...props} name="notes" rows={3} />}
        </Field>
      </form>
      <form aria-label="Pricing">
        <Field label="Unit price" description="US dollars">
          {(props) => (
            <InputGroup
              start={
                <Text as="span" aria-hidden="true">
                  USD
                </Text>
              }
            >
              <NumberInput {...props} name="price" min={1} max={3} step={0.5} defaultValue={2.5} />
            </InputGroup>
          )}
        </Field>
      </form>
      <form aria-label="Notification settings">
        <CheckboxGroup legend="Delivery channels" name="channels">
          <Label>
            <Checkbox value="email" defaultChecked /> Email delivery
          </Label>
          <Label>
            <Checkbox value="push" /> Push delivery
          </Label>
        </CheckboxGroup>
      </form>
      <form aria-label="Shipping preferences">
        <RadioGroup legend="Delivery method" name="delivery" defaultValue="standard" required>
          <Label>
            <RadioGroupItem value="standard" /> Standard delivery
          </Label>
          <Label>
            <RadioGroupItem value="overnight" disabled /> Overnight delivery
          </Label>
          <Label>
            <RadioGroupItem value="express" /> Express delivery
          </Label>
        </RadioGroup>
      </form>
      <form aria-label="Appearance preferences">
        <Label>
          <Switch name="compact" value="enabled" /> Compact layout
        </Label>
      </form>
      <form aria-label="Language preferences">
        <Field label="Language" required>
          {(props) => (
            <Select {...props} name="language" defaultValue="en">
              <option value="en">English</option>
              <option value="fr">French</option>
            </Select>
          )}
        </Field>
      </form>
      <form aria-label="Region preferences">
        <Field label="Primary region">
          {(props) => (
            <Combobox
              {...props}
              name="primaryRegion"
              options={[{ value: "eu", label: "Europe" }]}
            />
          )}
        </Field>
        <Field label="Other regions">
          {(props) => (
            <MultiSelect {...props} name="regions">
              <option value="eu">Europe</option>
              <option value="us">United States</option>
            </MultiSelect>
          )}
        </Field>
      </form>
      <form aria-label="Budget preferences">
        <RangeSlider
          legend="Budget range"
          min={0}
          max={10}
          defaultValue={[2, 8]}
          lowerName="from"
          upperName="to"
        />
      </form>
      <Alert tone="success" role="status">
        Display preferences saved.
      </Alert>
      <Spinner label="Loading preferences" size="sm" />
      <Dialog>
        <DialogTrigger asChild>
          <Button>Open preference details</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogTitle>Preference details</DialogTitle>
          <DialogDescription>Manage your display preferences.</DialogDescription>
          <DialogClose>Close preference details</DialogClose>
        </DialogContent>
      </Dialog>
      <Tabs defaultValue="display">
        <TabsList aria-label="Preferences">
          <TabsTrigger value="display">Display</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
        </TabsList>
        <TabsContent value="display">Display options</TabsContent>
        <TabsContent value="account">Account options</TabsContent>
      </Tabs>
      <Toaster duration={Infinity}>
        <Toast defaultOpen variant="success">
          <ToastTitle>Preferences saved</ToastTitle>
          <ToastClose>Dismiss saved preferences</ToastClose>
        </Toast>
      </Toaster>
      <form aria-label="Display feedback">
        <SegmentedControl
          legend="Layout"
          name="layout"
          options={[
            { value: "list", label: "List" },
            { value: "grid", label: "Grid" },
          ]}
          defaultValue="list"
        />
        <RatingInput legend="Experience" name="rating" defaultValue={3} />
      </form>
      <form aria-label="Entry examples">
        <Label>
          Example code <OTPInput name="code" />
        </Label>
        <Label htmlFor="example-tags">Example tags</Label>
        <TagInput id="example-tags" name="tag" defaultTags={["Docs"]} />
      </form>
    </main>
  );
}

function App() {
  const [mode, setMode] = useState<ResolvedColorMode>("light");

  return (
    <ThemeProvider colorMode={mode} brand={{ fontFamilyMono: "Consolas, monospace" }}>
      <ThemeExample
        onToggle={() => setMode((current) => (current === "light" ? "dark" : "light"))}
      />
    </ThemeProvider>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing consumer root");
createRoot(root).render(<App />);
