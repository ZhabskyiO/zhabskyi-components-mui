import type { Meta, StoryObj } from "@storybook/react";
import UserProfileCard from "./UserProfileCard";

const meta = {
  title: "Components/UserProfileCard",
  component: UserProfileCard,
  argTypes: {
    userId: { control: "text" },
    showBio: { control: "boolean" },
    locale: { control: "text" },
    onFollow: { action: "followed" }
  }
} satisfies Meta<typeof UserProfileCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    userId: "usr_1024",
    showBio: true
  }
};

export const WithoutBio: Story = {
  args: {
    userId: "usr_1024",
    showBio: false
  }
};
