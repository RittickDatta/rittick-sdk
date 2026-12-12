import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Blockquote, Code, Kbd, Text } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  code: string;
  keyChord: string;
  quotation: string;
  cite: string;
}

const meta = {
  title: "Components/Code Kbd and Blockquote",
  args: {
    code: "npm test",
    keyChord: "Ctrl",
    quotation: "Tests should describe what the reader can expect.",
    cite: "",
  },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    code: { control: "text" },
    keyChord: { control: "text" },
    quotation: { control: "text" },
    cite: { control: "text" },
  },
  parameters: { controls: { include: ["colorMode", "code", "keyChord", "quotation", "cite"] } },
  render: ({ colorMode, code, keyChord, quotation, cite }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <div style={{ display: "grid", gap: "0.75rem" }}>
          <Text>
            Run <Code>{code}</Code> from the workspace root.
          </Text>
          <Text>
            Press <Kbd>{keyChord}</Kbd> + <Kbd>C</Kbd> to stop the watcher.
          </Text>
          <Blockquote cite={cite || undefined}>{quotation}</Blockquote>
        </div>
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
