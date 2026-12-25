import { rowSelectionFeature, tableFeatures, useTable } from "@tanstack/react-table";
import { Checkbox } from "../../../checkbox";
import "../../../checkbox/checkbox.css";
import { CheckIcon } from "../../../checkbox/icons";
import { Table } from "../../../table";

const features = tableFeatures({ rowSelectionFeature });
const columns = [{ accessorKey: "name" }, { accessorKey: "role" }];
const team = [
  { name: "Noor", role: "Rigging" },
  { name: "Teo", role: "Survey" },
  { name: "Ines", role: "Medic" },
  { name: "Kofi", role: "Diver" },
];

export default function Team() {
  const table = useTable({ features, columns, data: team, getRowId: (person) => person.name });
  const all = table.getIsAllRowsSelected();
  const count = table.getSelectedRowModel().rows.length;
  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <Table.Root aria-label="Who goes down">
        <Table.Head>
          <Table.Row>
            {/* as narrow as the box in it */}
            <Table.ColumnHeader style={{ width: "1%" }}>
              <Checkbox.Root
                aria-label="Take everyone"
                checked={all}
                indeterminate={!all && table.getIsSomeRowsSelected()}
                onCheckedChange={(checked) => table.toggleAllRowsSelected(checked)}
                indicator={<CheckIcon />}
              />
            </Table.ColumnHeader>
            <Table.ColumnHeader>Name</Table.ColumnHeader>
            <Table.ColumnHeader>Role</Table.ColumnHeader>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {table.getRowModel().rows.map((row) => (
            <Table.Row key={row.id} selected={row.getIsSelected()}>
              <Table.Cell>
                <Checkbox.Root
                  aria-label={`Take ${row.original.name}`}
                  checked={row.getIsSelected()}
                  onCheckedChange={(checked) => row.toggleSelected(checked)}
                  indicator={<CheckIcon />}
                />
              </Table.Cell>
              <Table.RowHeader>{row.original.name}</Table.RowHeader>
              <Table.Cell>{row.original.role}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
      <output>
        {count} of {team.length} going down
      </output>
    </div>
  );
}
