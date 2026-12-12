import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Blockquote, Code, Kbd, Text } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const meta = {
  title: "Components/Code Kbd and Blockquote",
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <div style={{ display: "grid", gap: "0.75rem" }}>
          <Text>
            Run <Code>npm test</Code> from the workspace root.
          </Text>
          <Text>
            Press <Kbd>Ctrl</Kbd> + <Kbd>C</Kbd> to stop the watcher.
          </Text>
          <Blockquote>Tests should describe what the reader can expect.</Blockquote>
        </div>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;

export default meta;

type Story = StoryObj<{ colorMode: ResolvedColorMode }>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
