import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { ThemeProvider, useVisualStyle } from "./index.js";
import { ThemePortal } from "./theme/theme-portal.js";

function PortalContent() {
  const visualStyle = useVisualStyle("skeuomorphism");
  return (
    <button
      type="button"
      data-rittick-appearance="control"
      data-rittick-visual-style={visualStyle}
      data-rittick-focus
      data-rittick-motion
      data-rittick-target
    >
      Portaled action
    </button>
  );
}

function PortalExample({ customHost }: { customHost: boolean }) {
  const [host, setHost] = useState<HTMLDivElement | null>(null);
  return (
    <div data-rittick-motion-preference="reduce">
      <div ref={setHost} aria-label="Custom portal host" role="group" />
      <ThemeProvider colorMode="dark" brand={{ primary: "#123456" }} visualStyle="neumorphism">
        <ThemeProvider visualStyle="glassmorphism">
          <ThemePortal {...(customHost ? { container: host } : {})}>
            <PortalContent />
          </ThemePortal>
        </ThemeProvider>
      </ThemeProvider>
    </div>
  );
}

const meta = {
  title: "Development/Theme Portal",
  component: PortalExample,
} satisfies Meta<typeof PortalExample>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Body: Story = { args: { customHost: false } };
export const CustomHost: Story = { args: { customHost: true } };
