import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { HStack, Spinner } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/Spinner",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <HStack>
          <Spinner size="sm" />
          <Spinner />
          <Spinner size="lg" label="Loading results" />
        </HStack>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
