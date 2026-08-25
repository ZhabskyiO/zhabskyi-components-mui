import type { Meta, StoryObj } from "@storybook/react";
import DataTable from "./DataTable";

const meta = {
  title: "Components/DataTable",
  component: DataTable
} satisfies Meta<typeof DataTable>;

export default meta;
type Story = StoryObj<typeof meta>;

const columns = [
  { field: "name", headerName: "Name", sortable: true },
  { field: "email", headerName: "Email" },
  { field: "bio", headerName: "Bio", html: true }
];

const rows = [
  { name: "Ada", email: "ada@example.com", bio: "<b>Engineer</b>" },
  { name: "Grace", email: "grace@example.com", bio: "<i>Admiral</i>" }
];

export const Basic: Story = {
  args: { columns, rows }
};
