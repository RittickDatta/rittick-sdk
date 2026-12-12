import type { Meta, StoryObj } from "@storybook/react-vite";
import { VisualStyleShowcase } from "../.storybook/visual-style-showcase.js";
import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Text,
} from "./index.js";
import type { ResolvedColorMode } from "./index.js";

interface StoryArgs {
  colorMode: ResolvedColorMode;
  title: string;
  description: string;
  showFooter: boolean;
}

const meta = {
  title: "Components/Card",
  args: { title: "Workspace plan", description: "Team subscription", showFooter: true },
  argTypes: {
    colorMode: { control: "radio", options: ["light", "dark"] },
    title: { control: "text" },
    description: { control: "text" },
    showFooter: { control: "boolean" },
  },
  parameters: { controls: { include: ["colorMode", "title", "description", "showFooter"] } },
  render: ({ colorMode, title, description, showFooter }) => (
    <VisualStyleShowcase
      colorMode={colorMode}
      renderExample={() => (
        <Card as="section" aria-label={title}>
          <CardHeader>
            <CardTitle as="h3">{title}</CardTitle>
            <CardDescription>{description}</CardDescription>
          </CardHeader>
          <CardContent>
            <Text>8 seats in use</Text>
          </CardContent>
          {showFooter && (
            <CardFooter>
              <Button size="sm">Manage</Button>
              <Button size="sm" variant="outline">
                View plan
              </Button>
            </CardFooter>
          )}
        </Card>
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;
export const Light: Story = { args: { colorMode: "light" } };
export const Dark: Story = { args: { colorMode: "dark" } };
