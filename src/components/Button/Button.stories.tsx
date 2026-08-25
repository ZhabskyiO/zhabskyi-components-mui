import type { Meta, StoryObj } from "@storybook/react";
import Button from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  argTypes: {
    variant: { control: "select", options: ["contained", "outlined", "text"] },
    tone: { control: "select", options: ["primary", "secondary", "danger"] },
    size: { control: "select", options: ["small", "medium", "large"] },
    disabled: { control: "boolean" },
    onClick: { action: "clicked" }
  }
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    variant: "contained",
    tone: "primary",
    label: "Primary Button"
  }
};

export const Secondary: Story = {
  args: {
    variant: "contained",
    tone: "secondary",
    label: "Secondary Button"
  }
};

export const Danger: Story = {
  args: {
    variant: "contained",
    tone: "danger",
    label: "Danger Button"
  }
};

export const Outlined: Story = {
  args: {
    variant: "outlined",
    tone: "primary",
    label: "Outlined Button"
  }
};

export const Disabled: Story = {
  args: {
    disabled: true,
    label: "Disabled Button"
  }
};
