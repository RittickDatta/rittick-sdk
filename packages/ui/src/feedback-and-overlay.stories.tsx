import type { Meta, StoryObj } from "@storybook/react-vite";
import { useEffect, useState } from "react";
import { useStorybookPalette } from "../.storybook/storybook-brand.js";
import {
  Alert,
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  HStack,
  Spinner,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ThemeProvider,
  Toast,
  ToastClose,
  ToastDescription,
  Toaster,
  ToastTitle,
  VStack,
} from "./index.js";
import type { ResolvedColorMode, VisualStyle } from "./index.js";

type ExampleProps = {
  colorMode: ResolvedColorMode;
  visualStyle: VisualStyle;
  failFirstSave: boolean;
};

function ReviewAndSave({ colorMode, visualStyle, failFirstSave }: ExampleProps) {
  const semantic = useStorybookPalette(colorMode);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "error" | "saved">("idle");
  const [failedOnce, setFailedOnce] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const saving = saveState === "saving";

  useEffect(() => {
    if (!saving) return;

    const timer = setTimeout(() => {
      if (failFirstSave && !failedOnce) {
        setFailedOnce(true);
        setSaveState("error");
      } else {
        setSaveState("saved");
        setToastOpen(true);
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [saving, failFirstSave, failedOnce]);

  function save() {
    setReviewOpen(false);
    setToastOpen(false);
    setSaveState("saving");
  }

  return (
    <ThemeProvider colorMode={colorMode} visualStyle={visualStyle} semantic={semantic}>
      <Toaster>
        <VStack>
          <h2>Release notes</h2>
          <p>Review the draft before saving it.</p>
          <Dialog open={reviewOpen} onOpenChange={(open) => setReviewOpen(open && !saving)}>
            <DialogTrigger asChild>
              <Button aria-disabled={saving}>Review draft</Button>
            </DialogTrigger>
            <DialogContent>
              <VStack>
                <DialogTitle>Review release notes</DialogTitle>
                <DialogDescription>
                  Check the summary and visibility before saving.
                </DialogDescription>
                <Tabs defaultValue="summary">
                  <TabsList aria-label="Draft details">
                    <TabsTrigger value="summary">Summary</TabsTrigger>
                    <TabsTrigger value="visibility">Visibility</TabsTrigger>
                  </TabsList>
                  <TabsContent value="summary">Adds keyboard shortcuts for editing.</TabsContent>
                  <TabsContent value="visibility">Only editors can see this draft.</TabsContent>
                </Tabs>
                <HStack>
                  <DialogClose asChild>
                    <Button variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button onClick={save}>Save draft</Button>
                </HStack>
              </VStack>
            </DialogContent>
          </Dialog>
          {saving && (
            <HStack role="status">
              <Spinner size="sm" />
              Saving draft…
            </HStack>
          )}
          {saveState === "error" && (
            <Alert tone="danger" role="alert">
              The draft could not be saved. Review the draft to try again.
            </Alert>
          )}
          {saveState === "saved" && <p>Last save succeeded.</p>}
        </VStack>
        <Toast open={toastOpen} onOpenChange={setToastOpen} variant="success" type="foreground">
          <ToastTitle>Draft saved</ToastTitle>
          <ToastDescription>The release notes are ready for another edit.</ToastDescription>
          <ToastClose>Dismiss</ToastClose>
        </Toast>
      </Toaster>
    </ThemeProvider>
  );
}

const meta = {
  title: "Examples/Feedback and Overlay",
  component: ReviewAndSave,
  args: { colorMode: "light", visualStyle: "claymorphism", failFirstSave: false },
  argTypes: {
    visualStyle: {
      control: "select",
      options: [
        "claymorphism",
        "neumorphism",
        "skeuomorphism",
        "glassmorphism",
        "cyberpunk",
        "neubrutalism",
      ],
    },
  },
} satisfies Meta<typeof ReviewAndSave>;

export default meta;
type Story = StoryObj<typeof meta>;
export const SaveDraft: Story = {};
export const RetrySave: Story = {
  args: { colorMode: "dark", visualStyle: "cyberpunk", failFirstSave: true },
};
