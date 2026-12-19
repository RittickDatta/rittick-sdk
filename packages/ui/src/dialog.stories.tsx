import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import {
  Button,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  HStack,
} from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/Dialog",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Dialog>
          <DialogTrigger asChild>
            <Button>Review changes</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogTitle>Review changes</DialogTitle>
            <DialogDescription>Your updates are ready to submit.</DialogDescription>
            <HStack>
              <DialogClose asChild>
                <Button>Cancel</Button>
              </DialogClose>
              <DialogClose asChild>
                <Button>Done</Button>
              </DialogClose>
            </HStack>
          </DialogContent>
        </Dialog>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
