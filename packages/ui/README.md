# @rittick/ui

[**@rittick/ui 0.1.0**](https://www.npmjs.com/package/@rittick/ui/v/0.1.0) is the first public release of Rittick UI, a React 19 component library for building themed interfaces, forms, and feedback flows. It ships as ESM with TypeScript declarations and a compiled stylesheet.

## What’s included

- **Six visual styles**, each available in light and dark mode: Claymorphism (the default), Neumorphism, Skeuomorphism, Glassmorphism, Cyberpunk, and Neubrutalism.
- **App-wide theming** with `ThemeProvider`. Follow the user’s system color preference, customize brand colors, and override the visual style on supported components.
- **Accessible building blocks** with native form controls where appropriate, visible keyboard focus, reduced-motion support, and focus management for dialogs.
- **Scoped, precompiled CSS**. Import the stylesheet once in your app. Consumers need no Tailwind setup.

## Components to start with

| Build                    | Components                                                                    |
| ------------------------ | ----------------------------------------------------------------------------- |
| Page layouts and content | `Container`, `Stack`, `Grid`, `Heading`, `Text`, `Card`                       |
| Actions and navigation   | `Button`, `IconButton`, `Link`, `Tabs`                                        |
| Forms                    | `Field`, `Input`, `PasswordInput`, `Textarea`, `Select`, `Checkbox`, `Switch` |
| Feedback and overlays    | `Alert`, `Spinner`, `Dialog`, `Toast` and `Toaster`                           |

## Quick start

In an existing React 19 app with a CSS-aware bundler such as Vite, install the package.

```bash
npm install @rittick/ui
```

React and React DOM 19 are peer dependencies. Add them to your app if they aren’t already installed. The first release supports Node.js 22 and 24 and TypeScript 5.8 or later within the 5.x line.

### Build a profile form

Paste this into `App.tsx`. The form previews the submitted name in local state.

```tsx
import { useState } from "react";
import {
  Alert,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Field,
  Input,
  ThemeProvider,
  VStack,
} from "@rittick/ui";
import "@rittick/ui/styles.css";

export default function App() {
  const [displayName, setDisplayName] = useState("");
  const [savedName, setSavedName] = useState("");

  return (
    <ThemeProvider colorMode="system" visualStyle="claymorphism">
      <Card as="main">
        <CardHeader>
          <CardTitle as="h1">Edit profile</CardTitle>
        </CardHeader>
        <CardContent>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSavedName(displayName.trim());
            }}
          >
            <VStack gap="md">
              <Field label="Display name" description="Shown on your profile." required>
                {(controlProps) => (
                  <Input
                    {...controlProps}
                    autoComplete="nickname"
                    value={displayName}
                    onChange={(event) => setDisplayName(event.target.value)}
                  />
                )}
              </Field>
              <Button type="submit" disabled={!displayName.trim()}>
                Save profile
              </Button>
              <div role="status">
                {savedName && <Alert tone="success">Profile saved for {savedName}.</Alert>}
              </div>
            </VStack>
          </form>
        </CardContent>
      </Card>
    </ThemeProvider>
  );
}
```

1. **Load the styles.** Keep the `styles.css` import once in your app. In a larger app, put it in your entry point.
2. **Try another look.** Change `visualStyle` to `glassmorphism` and set `colorMode` to `dark`. Use `system` to follow the device preference.
3. **Connect your own save handler.** `Field` connects the label and description to `Input` through the supplied control props. Replace the local state update in `onSubmit` with your app’s save call.

## Explore the library

- [Atomic primitives](https://github.com/RittickDatta/rittick-sdk/blob/main/docs/ui/atomic-primitives.md) for typography, layout, and basic controls.
- [Form integration](https://github.com/RittickDatta/rittick-sdk/blob/main/docs/ui/form-integration.md) for React Hook Form and Zod examples.
- [Feedback and overlays](https://github.com/RittickDatta/rittick-sdk/blob/main/docs/ui/feedback-and-overlay.md) for dialog, tabs, loading, and toast flows.
- [Release notes](https://github.com/RittickDatta/rittick-sdk/blob/main/packages/ui/CHANGELOG.md) for what shipped in 0.1.0.

## Run Storybook locally

Clone this repo and use Node.js 22.13 or later on the Node 22 line, or Node.js 24. The workspace declares npm 10.9.2.

```bash
npm ci
npm run storybook
```

### Visual defaults and migration

Change the provider's `visualStyle` to switch materials and the default primary and accent colors.
An explicit color wins at the nearest provider, including when a child changes
only the style or mode. Set both colors to retain the previous shared defaults
across every style and mode.

```tsx
<ThemeProvider visualStyle="glassmorphism" brand={{ primary: "#4f46e5", accent: "#7c3aed" }}>
  <Card>
    <CardTitle>Welcome</CardTitle>
    <CardFooter>
      <Button>Get started</Button>
    </CardFooter>
  </Card>
</ThemeProvider>
```

Import the components from `@rittick/ui` and load `@rittick/ui/styles.css` once.
The application supplies the backdrop for translucent surfaces. Check contrast
on your own backgrounds and with custom colors. In Storybook, **Examples → Visual refinement**
shows the same composition in both modes, a sign-in example and mixed styles.

Open **Development → Atomic Primitives** to compare the six visual styles. Use **Primary** and **Accent** to preview brand colors and the **Palette** tab to adjust light and dark colors independently.

For contributor checks, run `npm run check:workspace` and `npm test`. Run `npm run check:consumer` to test the packed UI library in a clean React app. Use `npm run check:consumer -- --install-browser` if Playwright Chromium needs to be installed.

See the [architecture](https://github.com/RittickDatta/rittick-sdk/blob/main/ARCHITECTURE.md), [UI release runbook](https://github.com/RittickDatta/rittick-sdk/blob/main/docs/ui/release.md), and [roadmap](https://github.com/RittickDatta/rittick-sdk/blob/main/ROADMAP.md) for project details. `@rittick/auth` is planned separately.
