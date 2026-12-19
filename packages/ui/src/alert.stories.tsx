import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Alert, VStack } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/Alert",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <VStack>
          <Alert>Scheduled maintenance starts at 8 p.m.</Alert>
          <Alert tone="success">Success: Your changes were saved.</Alert>
          <Alert tone="warning">Warning: Your session expires soon.</Alert>
          <Alert tone="danger">Error: Your changes could not be saved.</Alert>
        </VStack>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
