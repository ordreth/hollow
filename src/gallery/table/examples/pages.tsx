import { createPaginatedRowModel, rowPaginationFeature, tableFeatures, useTable } from "@tanstack/react-table";
import { Button } from "../../../button";
import "../../../button/button.css";
import { Table } from "../../../table";

const features = tableFeatures({ rowPaginationFeature, paginatedRowModel: createPaginatedRowModel() });
const columns = [{ accessorKey: "day" }, { accessorKey: "entry" }];
const log = [
  "Rigged the entrance pitch.",
  "Found the dry room.",
  "Water up to the knee.",
  "Mapped the upper gallery.",
  "Lost a glove, kept the hand.",
  "Cold draught from the east.",
  "Reached the sump.",
  "Hauled the bags out.",
  "Slept until noon.",
].map((entry, index) => ({ day: index + 1, entry }));

export default function Log() {
  const table = useTable({ features, columns, data: log, initialState: { pagination: { pageIndex: 0, pageSize: 4 } } });
  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <Table.Root aria-label="Expedition log">
        <Table.Head>
          <Table.Row>
            <Table.ColumnHeader data-numeric>Day</Table.ColumnHeader>
            <Table.ColumnHeader>Entry</Table.ColumnHeader>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {table.getRowModel().rows.map((row) => (
            <Table.Row key={row.id}>
              <Table.RowHeader data-numeric>{row.original.day}</Table.RowHeader>
              <Table.Cell>{row.original.entry}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.5rem",
        }}
      >
        <Button disabled={!table.getCanPreviousPage()} focusableWhenDisabled onClick={() => table.previousPage()}>
          Earlier
        </Button>
        <output>
          Page {table.state.pagination.pageIndex + 1} of {table.getPageCount()}
        </output>
        <Button disabled={!table.getCanNextPage()} focusableWhenDisabled onClick={() => table.nextPage()}>
          Later
        </Button>
      </div>
    </div>
  );
}
