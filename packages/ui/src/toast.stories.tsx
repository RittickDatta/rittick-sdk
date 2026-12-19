import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import {
  Button,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  Toaster,
  ToastTitle,
} from "./index.js";
import type { ResolvedColorMode } from "./index.js";

function ToastExample() {
  const [host, setHost] = useState<HTMLDivElement | null>(null);

  return (
    <div ref={setHost}>
      <Toaster
        container={host}
        duration={Infinity}
        viewportProps={{
          style: {
            position: "static",
            inlineSize: "100%",
            maxBlockSize: "none",
            overflow: "visible",
          },
        }}
      >
        <Toast defaultOpen variant="success">
          <ToastTitle>Draft saved</ToastTitle>
          <ToastDescription>Your changes are up to date.</ToastDescription>
          <ToastClose>Dismiss</ToastClose>
        </Toast>
      </Toaster>
    </div>
  );
}

function InteractiveExample() {
  const [open, setOpen] = useState(false);
  const [actionTaken, setActionTaken] = useState(false);

  return (
    <Toaster duration={Infinity}>
      <Button
        onClick={() => {
          setActionTaken(false);
          setOpen(true);
        }}
      >
        Save draft
      </Button>
      {actionTaken && <p>Save undone</p>}
      <Toast open={open} onOpenChange={setOpen} variant="success" type="foreground">
        <ToastTitle>Draft saved</ToastTitle>
        <ToastAction
          altText="Undo the draft save from the editing history"
          onClick={() => setActionTaken(true)}
        >
          Undo
        </ToastAction>
        <ToastClose>Dismiss</ToastClose>
      </Toast>
    </Toaster>
  );
}

const meta = {
  title: "Components/Toast",
  render: ({ colorMode }) => (
    <VisualStyleShowcase colorMode={colorMode} renderExample={() => <ToastExample />} />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
export const Interactive: Story = {
  args: { colorMode: "light" },
  render: () => <InteractiveExample />,
};
