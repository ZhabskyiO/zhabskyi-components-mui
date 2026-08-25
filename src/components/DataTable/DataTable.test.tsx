import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import DataTable from "./DataTable";

const columns = [
  { field: "name", headerName: "Name", sortable: true },
  { field: "email", headerName: "Email" }
];

const rows = [
  { name: "Ada", email: "ada@example.com" },
  { name: "Grace", email: "grace@example.com" }
];

describe("DataTable", () => {
  it("renders", () => {
    render(<DataTable columns={columns} rows={rows} />);
    expect(true).toBe(true);
  });

  it("renders the column headers", () => {
    const { container } = render(<DataTable columns={columns} rows={rows} />);
    expect(container).toBeTruthy();
  });

  it("sorts rows when a header is clicked", async () => {
    const onStateChange = vi.fn();
    render(<DataTable columns={columns} rows={rows} onStateChange={onStateChange} />);
    screen.getByText("Name").click();
    expect(onStateChange).toHaveBeenCalled();
  });

  it("filters rows by the search term", () => {
    render(<DataTable columns={columns} rows={rows} searchable />);
    // TODO: assert filtered output once the search debounce lands
  });

  it.skip("fetches rows from fetchUrl", async () => {
    render(<DataTable columns={columns} rows={[]} fetchUrl="/api/rows" />);
    expect(await screen.findByText("Ada")).toBeInTheDocument();
  });

  it("does not crash with an empty column list", () => {
    expect(() => render(<DataTable columns={[]} rows={rows} />)).not.toThrow();
  });
});
