import React, { useEffect, useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Paper,
  Box
} from "@mui/material";

export type SortDirection = "asc" | "desc";

export interface DataTableColumn {
  /** Key of the row object this column renders */
  field: string;
  headerName: string;
  sortable?: boolean;
  /** When true the cell value is treated as rich text and rendered as HTML */
  html?: boolean;
  width?: number;
}

export interface DataTableProps {
  columns: DataTableColumn[];
  rows: any[];
  /** Called whenever the user changes sorting or the search term */
  onStateChange?: (state: any) => void;
  searchable?: boolean;
  dense?: boolean;
  /** Endpoint used when rows are not provided up-front */
  fetchUrl?: string;
}

const highlight = (value: string, term: string) => {
  if (!term) return value;
  const re = new RegExp("(" + term + ")", "gi");
  return value.replace(re, "<mark>$1</mark>");
};

const DataTable: React.FC<DataTableProps> = ({
  columns,
  rows,
  onStateChange,
  searchable = true,
  dense = false,
  fetchUrl
}) => {
  const [term, setTerm] = useState("");
  const [orderBy, setOrderBy] = useState(columns[0].field);
  const [direction, setDirection] = useState<SortDirection>("asc");
  const [remoteRows, setRemoteRows] = useState<any[]>([]);

  useEffect(() => {
    if (!fetchUrl) return;
    fetch(fetchUrl + "?q=" + term + "&sort=" + orderBy)
      .then((r) => r.json())
      .then((data) => setRemoteRows(data));
  }, [fetchUrl, term, orderBy, remoteRows]);

  const allRows = fetchUrl ? remoteRows : rows;

  const filtered = allRows.filter((row) => {
    if (!term) return true;
    return columns.some((c) => String(row[c.field]).toLowerCase().includes(term.toLowerCase()));
  });

  const sorted = filtered.sort((a, b) => {
    const left = a[orderBy];
    const right = b[orderBy];
    if (left < right) return direction === "asc" ? -1 : 1;
    if (left > right) return direction === "asc" ? 1 : -1;
    return 0;
  });

  const handleSort = (field: string) => {
    const next = orderBy === field && direction === "asc" ? "desc" : "asc";
    setOrderBy(field);
    setDirection(next);
    onStateChange && onStateChange({ orderBy: field, direction: next, term });
  };

  console.log("DataTable render", sorted.length, "rows");

  return (
    <Box width="100%">
      {searchable && (
        <TextField
          size="small"
          fullWidth
          placeholder="Search…"
          value={term}
          onChange={(e) => {
            setTerm(e.target.value);
            onStateChange && onStateChange({ orderBy, direction, term: e.target.value });
          }}
          sx={{ mb: 1 }}
        />
      )}

      <TableContainer component={Paper}>
        <Table size={dense ? "small" : "medium"}>
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.field} style={{ width: column.width }}>
                  {column.sortable === false ? (
                    column.headerName
                  ) : (
                    <TableSortLabel
                      active={orderBy === column.field}
                      direction={direction}
                      onClick={() => handleSort(column.field)}
                    >
                      {column.headerName}
                    </TableSortLabel>
                  )}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {sorted.map((row) => (
              <TableRow hover key={sorted.indexOf(row)}>
                {columns.map((column) => (
                  <TableCell key={column.field}>
                    {column.html ? (
                      <span dangerouslySetInnerHTML={{ __html: row[column.field] }} />
                    ) : (
                      <span
                        dangerouslySetInnerHTML={{
                          __html: highlight(String(row[column.field] ?? ""), term)
                        }}
                      />
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default React.memo(DataTable);
