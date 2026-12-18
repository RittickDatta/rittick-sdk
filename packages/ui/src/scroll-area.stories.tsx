import type { Meta, StoryObj } from "@storybook/react-vite";
import { ScrollArea } from "./index.js";
import type { ScrollAreaProps } from "./index.js";

interface StoryArgs {
  axis: NonNullable<ScrollAreaProps["axis"]>;
}

const meta = {
  title: "Components/ScrollArea",
  args: { axis: "y" },
  argTypes: { axis: { control: "select", options: ["y", "x", "both"] } },
  render: ({ axis }) => (
    <>
      <ScrollArea
        axis={axis}
        id="activity"
        aria-label="Recent activity"
        style={{ maxInlineSize: 440, maxBlockSize: 160 }}
      >
        <ul
          style={{
            minInlineSize: axis === "y" ? undefined : 640,
            display: "grid",
            gap: 12,
            margin: 0,
            paddingBlock: 12,
          }}
        >
          <li>Invoice paid</li>
          <li>Subscription renewed</li>
          <li>Team invitation accepted</li>
          <li>Monthly report ready</li>
          <li>Billing address updated</li>
          <li>Export completed</li>
          <li>Payment method confirmed</li>
          <li>Preferences saved</li>
        </ul>
      </ScrollArea>
      <a href="#activity">Back to activity</a>
    </>
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Activity: Story = {};
