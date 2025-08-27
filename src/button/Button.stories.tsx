import type { Meta, StoryObj } from "@storybook/react-vite";
import Button from "./Button";
import { fn } from "@storybook/test";

// ① Default export
const meta: Meta<typeof Button> = {
  title: "Primitives/Button",
  tags: ["autodocs"],
  component: Button,
  parameters: {
    layout: "centered",
  },
  args: { onClick: fn() },
};

export default meta;

// ② Defining story
type Story = StoryObj<typeof Button>;

export const Example: Story = {
  args: {
    label: "Button",
  },
};

export const BasicButton: Story = {
  decorators: [
    (Story, context) => (
      <div className="flex space-x-4">
        <Story args={{ ...context.args, label: "Default" }} />
        <Story
          args={{ ...context.args, label: "Destructive", variant: "danger" }}
        />
        <Story
          args={{ ...context.args, label: "Cancel", variant: "outlined" }}
        />
        <Story args={{ ...context.args, label: "Subtle", variant: "subtle" }} />
        <Story args={{ ...context.args, label: "Ghost", variant: "ghost" }} />
        <Story args={{ ...context.args, label: "Link", variant: "link" }} />
      </div>
    ),
  ],
};

export const ButtonSize: Story = {
  decorators: [
    (Story, context) => (
      <div className="flex space-x-4 space-y-4 items-baseline">
        <Story args={{ ...context.args, label: "Small", size: "sm" }} />
        <Story args={{ ...context.args, label: "Medium" }} />
        <Story args={{ ...context.args, label: "Large", size: "lg" }} />
      </div>
    ),
  ],
};
