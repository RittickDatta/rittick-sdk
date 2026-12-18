import type { Meta, StoryObj } from "@storybook/react-vite";
import { AspectRatio, Image } from "./index.js";
import type { ImageProps } from "./index.js";

interface StoryArgs {
  ratio: number;
  fit: NonNullable<ImageProps["fit"]>;
}

const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="midnightblue"/><circle cx="320" cy="180" r="120" fill="gold"/></svg>';
const src = `data:image/svg+xml,${encodeURIComponent(svg)}`;

const meta = {
  title: "Components/AspectRatio and Image",
  args: { ratio: 16 / 9, fit: "cover" },
  argTypes: {
    ratio: { control: { type: "number", min: 0.25, max: 4, step: 0.25 } },
    fit: { control: "select", options: ["contain", "cover", "fill", "none", "scale-down"] },
  },
  render: ({ ratio, fit }) => (
    <div style={{ maxWidth: 480 }}>
      <AspectRatio ratio={ratio}>
        <Image
          alt="Gold circle on a blue background"
          src={src}
          width={640}
          height={360}
          fit={fit}
        />
      </AspectRatio>
    </div>
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Responsive: Story = {};
