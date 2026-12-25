import {
  columnFilteringFeature,
  createFilteredRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { Field } from "../../../field";
import "../../../field/field.css";
import { Table } from "../../../table";

const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { includesString: filterFn_includesString },
});
const columns = [
  { accessorKey: "find", header: "Find" },
  { accessorKey: "where", header: "Where" },
];
const finds = [
  { find: "Clay lamp", where: "Upper gallery" },
  { find: "Bone needle", where: "The dry room" },
  { find: "Iron piton", where: "Upper gallery" },
  { find: "Glass bead", where: "Sump edge" },
  { find: "Wooden ladder rung", where: "The dry room" },
];

export default function Finds() {
  const table = useTable({ features, columns, data: finds, globalFilterFn: "includesString" });
  const { rows } = table.getRowModel();
  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <Field.Root>
        <Field.Label>Search the finds</Field.Label>
        <Field.Input type="search" onValueChange={(text) => table.setGlobalFilter(text)} />
      </Field.Root>
      <Table.Root aria-label="Finds">
        <Table.Head>
          <Table.Row>
            <Table.ColumnHeader>Find</Table.ColumnHeader>
            <Table.ColumnHeader>Where</Table.ColumnHeader>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {rows.map((row) => (
            <Table.Row key={row.id}>
              <Table.RowHeader>{row.original.find}</Table.RowHeader>
              <Table.Cell>{row.original.where}</Table.Cell>
            </Table.Row>
          ))}
          {rows.length === 0 && (
            <Table.Row>
              <Table.Empty colSpan={columns.length}>Nothing found by that name.</Table.Empty>
            </Table.Row>
          )}
        </Table.Body>
      </Table.Root>
      {/* said aloud as it changes: the rows themselves come and go in silence */}
      <output>
        {rows.length} of {finds.length} finds
      </output>
    </div>
  );
}
