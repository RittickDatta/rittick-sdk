import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import {
  Alert,
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
  Checkbox,
  Field,
  Input,
  PasswordInput,
  Link,
  Label,
  ThemeProvider,
  useTheme,
} from "./index.js";
import type { ResolvedColorMode } from "./index.js";

function Sample() {
  const { visualStyle, resolvedColorMode, semantic } = useTheme();
  const scenery = {
    claymorphism: "#f1e6ff",
    neumorphism: "#e2e8f0",
    skeuomorphism: "#544638",
    glassmorphism:
      "radial-gradient(circle at 80% 26%,#ffffff66 0 18%,transparent 18.5%),radial-gradient(circle at 16% 78%,#99deff77 0 15%,transparent 15.5%),linear-gradient(145deg,#4338ca,#be185d)",
    cyberpunk: "#090b1d",
    neubrutalism: "#fff4c4",
  };
  return (
    <div
      style={{
        padding: "1.5rem 9%",
        borderRadius: "1rem",
        background:
          resolvedColorMode === "dark" && visualStyle !== "glassmorphism"
            ? semantic.background
            : scenery[visualStyle],
      }}
    >
      <Card>
        <CardHeader>
          <CardTitle>Welcome</CardTitle>
          <CardDescription>Explore our platform.</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button>Get started</Button>
        </CardFooter>
      </Card>
    </div>
  );
}

function SignIn() {
  return (
    <Card>
      <CardTitle>Sign in</CardTitle>
      <Field label="Email">
        {(props) => <Input {...props} type="email" autoComplete="username" />}
      </Field>
      <Field label="Password">{(props) => <PasswordInput {...props} />}</Field>
      <Label>
        <Checkbox /> Remember me
      </Label>
      <Link href="#recovery">Forgot password?</Link>
      <Alert tone="danger">Check your email and password.</Alert>
      <CardFooter>
        <Button>Sign in</Button>
        <Button loading>Signing in</Button>
      </CardFooter>
    </Card>
  );
}
interface Args {
  colorMode: ResolvedColorMode;
  example: "reference" | "form" | "mixed";
}
export default {
  title: "Examples/Visual refinement",
  render: ({ colorMode, example }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() =>
        example === "form" ? (
          <SignIn />
        ) : example === "mixed" ? (
          <ThemeProvider brand={{ primary: "#14745b" }}>
            <Card>
              <CardTitle>Preferences</CardTitle>
              <CardFooter>
                <Button>Save</Button>
                <Button visualStyle="neubrutalism">Reset</Button>
              </CardFooter>
            </Card>
          </ThemeProvider>
        ) : (
          <Sample />
        )
      }
    />
  ),
} satisfies Meta<Args>;
type Story = StoryObj<Args>;
export const Light: Story = { args: { colorMode: "light", example: "reference" } };
export const Dark: Story = { args: { colorMode: "dark", example: "reference" } };
export const SignInForm: Story = { args: { colorMode: "light", example: "form" } };
export const MixedStyles: Story = { args: { colorMode: "light", example: "mixed" } };
