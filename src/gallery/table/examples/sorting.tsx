import {
  createColumnHelper,
  createSortedRowModel,
  rowSortingFeature,
  sortFn_basic,
  sortFn_text,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { Table } from "../../../table";
import { SortIcon } from "../../../table/icons";

type Cave = { name: string; depth: number; length: number };

// TanStack Table orders the rows; the parts show them. All of this is defined once, outside the component.
const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { basic: sortFn_basic, text: sortFn_text },
});
const column = createColumnHelper<typeof features, Cave>();
const columns = column.columns([
  column.accessor("name", { header: "Cave", sortFn: "text" }),
  column.accessor("depth", { header: "Deep (m)", sortFn: "basic" }),
  column.accessor("length", { header: "Long (km)", sortFn: "basic" }),
]);
const caves: Cave[] = [
  { name: "Echo Shaft", depth: 412, length: 7.4 },
  { name: "Old Cistern", depth: 58, length: 1.2 },
  { name: "Blind River", depth: 230, length: 18.6 },
  { name: "The Bellows", depth: 655, length: 11.0 },
];
const order = { asc: "ascending", desc: "descending" } as const;

export default function Caves() {
  const table = useTable({ features, columns, data: caves });
  return (
    <Table.Root aria-label="Caves surveyed">
      <Table.Head>
        {table.getHeaderGroups().map((group) => (
          <Table.Row key={group.id}>
            {group.headers.map((header) => {
              const sort = header.column.getIsSorted();
              return (
                <Table.ColumnHeader
                  key={header.id}
                  data-numeric={header.column.id !== "name" || undefined}
                  aria-sort={sort ? order[sort] : undefined}
                >
                  <Table.SortButton onClick={header.column.getToggleSortingHandler()} indicator={<SortIcon />}>
                    <table.FlexRender header={header} />
                  </Table.SortButton>
                </Table.ColumnHeader>
              );
            })}
          </Table.Row>
        ))}
      </Table.Head>
      <Table.Body>
        {table.getRowModel().rows.map((row) => (
          <Table.Row key={row.id}>
            {row.getAllCells().map((cell) => {
              const Part = cell.column.id === "name" ? Table.RowHeader : Table.Cell;
              return (
                <Part key={cell.id} data-numeric={cell.column.id !== "name" || undefined}>
                  <table.FlexRender cell={cell} />
                </Part>
              );
            })}
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}
