import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import { Avatar, AvatarGroup } from "./index.js";
import type { AvatarProps, ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  name: string;
  size: NonNullable<AvatarProps["size"]>;
  max: number;
}

const meta = {
  title: "Components/Avatar and AvatarGroup",
  args: { name: "Ada Lovelace", size: "md", max: 2 },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    name: { control: "text" },
    size: { control: "radio", options: ["sm", "md", "lg"] },
    max: { control: { type: "number", min: 0, max: 3, step: 1 } },
  },
  parameters: { controls: { include: ["colorMode", "name", "size", "max"] } },
  render: ({ colorMode, name, size, max }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <AvatarGroup aria-label="Contributors" max={max}>
          <Avatar name={name} size={size} />
          <Avatar name="Grace Hopper" size={size} />
          <Avatar name="Katherine Johnson" size={size} />
        </AvatarGroup>
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
