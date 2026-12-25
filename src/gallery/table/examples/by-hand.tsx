import { useState } from "react";
import { Table } from "../../../table";

const camps = [
  { name: "Base camp", depth: 0, beds: 12 },
  { name: "Gallery camp", depth: 340, beds: 6 },
  { name: "Sump camp", depth: 610, beds: 3 },
  { name: "Balcony bivouac", depth: 180, beds: 2 },
];
type Column = keyof (typeof camps)[number];
const columns: [Column, string][] = [
  ["name", "Camp"],
  ["depth", "Below (m)"],
  ["beds", "Beds"],
];

// no engine: a few rows are sorted by hand, and the heading says how
export default function Camps() {
  const [sort, setSort] = useState<{ by: Column; down: boolean }>({ by: "depth", down: false });
  const rows = camps.toSorted((a, b) => {
    const order = a[sort.by] > b[sort.by] ? 1 : -1;
    return sort.down ? -order : order;
  });
  return (
    <Table.Root aria-label="Camps">
      <Table.Head>
        <Table.Row>
          {columns.map(([key, title]) => (
            <Table.ColumnHeader
              key={key}
              data-numeric={key !== "name" || undefined}
              aria-sort={sort.by !== key ? undefined : sort.down ? "descending" : "ascending"}
            >
              <Table.SortButton onClick={() => setSort({ by: key, down: sort.by === key && !sort.down })}>
                {title}
              </Table.SortButton>
            </Table.ColumnHeader>
          ))}
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.map((camp) => (
          <Table.Row key={camp.name}>
            <Table.RowHeader>{camp.name}</Table.RowHeader>
            <Table.Cell data-numeric>{camp.depth}</Table.Cell>
            <Table.Cell data-numeric>{camp.beds}</Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}
