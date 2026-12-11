import type { Meta, StoryObj } from "@storybook/react-vite";

const meta = {
  title: "Development/Storybook",
} satisfies Meta;

export default meta;

export const Preview: StoryObj<typeof meta> = {
  render: () => <p>Rittick UI Storybook is ready for component development.</p>,
};
