import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Card, Label, Switch, VStack } from "./index.js";
import type { ResolvedColorMode } from "./index.js";

const labelStyle = { display: "inline-flex", alignItems: "center", gap: "0.5rem" } as const;
const meta = {
  title: "Components/Switch",
  argTypes: { colorMode: { control: "radio", options: ["light", "dark"] } },
  render: ({ colorMode }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Card>
          <VStack gap="sm">
            <Label style={labelStyle}>
              <Switch defaultChecked /> Email alerts
            </Label>
            <Label style={labelStyle}>
              <Switch /> Push alerts
            </Label>
            <Label style={labelStyle}>
              <Switch disabled /> SMS alerts
            </Label>
          </VStack>
        </Card>
      )}
    />
  ),
} satisfies Meta<{ colorMode: ResolvedColorMode }>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
