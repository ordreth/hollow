import { useState } from "react";
import { Table } from "../../table";
import { Exploder, type Plane } from "../ui/Exploder";

// the geometry every plane shares, so that together they are one table
const W = 264;
const ROW = 34;
const NAME = 148;
const HEIGHT = ROW * 4;

const finds = [
  { name: "Lamp", age: 310 },
  { name: "Needle", age: 1200 },
  { name: "Bead", age: 640 },
];
type Sheet = { rows: typeof finds; down: boolean };

function Engine({ rows, down }: Sheet) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>yours: TanStack Table, or toSorted</code>
      <code style={{ top: ROW }}>sort: age, {down ? "desc" : "asc"}</code>
      <code style={{ top: ROW * 2 }}>rows: {rows.map((row) => row.name).join(", ")}</code>
    </div>
  );
}

function Behaviour({ down }: Sheet) {
  return (
    <div className="aria">
      <code style={{ top: 2 }}>table, named by its caption</code>
      <code style={{ top: ROW + 2 }}>th scope="col" aria-sort="{down ? "descending" : "ascending"}"</code>
      <code style={{ top: ROW * 2 + 2 }}>th scope="row"</code>
      <code style={{ top: ROW * 3 + 2 }}>td</code>
    </div>
  );
}

function Core() {
  return (
    <div className="bones">
      <span style={{ top: 0, height: ROW - 4, width: W }}>Caption</span>
      <span style={{ top: ROW, height: ROW - 4, width: NAME - 4 }}>ColumnHeader</span>
      <span style={{ top: ROW, left: NAME, height: ROW - 4, width: W - NAME }}>SortButton</span>
      <span style={{ top: ROW * 2, height: ROW - 4, width: NAME - 4 }}>RowHeader</span>
      <span style={{ top: ROW * 2, left: NAME, height: ROW - 4, width: W - NAME }}>Cell</span>
    </div>
  );
}

// a picture of the surface, not a table to use: nothing in it takes the focus
function Surface({ rows, down }: Sheet) {
  const tall = { height: ROW, paddingBlock: 0 };
  return (
    <Table.Root style={{ width: W, tableLayout: "fixed" }}>
      <Table.Caption style={tall}>Finds</Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.ColumnHeader style={{ ...tall, width: NAME }}>Find</Table.ColumnHeader>
          <Table.ColumnHeader data-numeric aria-sort={down ? "descending" : "ascending"} style={tall}>
            <span data-table-sort="">
              Years
              <span data-part="table-sort-indicator" />
            </span>
          </Table.ColumnHeader>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        {rows.slice(0, 2).map((row, index) => (
          <Table.Row key={row.name} selected={index === 0}>
            <Table.RowHeader style={tall}>{row.name}</Table.RowHeader>
            <Table.Cell data-numeric style={tall}>
              {row.age}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}

export function Anatomy() {
  // said once, here: the live table and the planes show the same thing
  const [down, setDown] = useState(false);
  const rows = finds.toSorted((a, b) => (a.age - b.age) * (down ? -1 : 1));
  const sheet = { rows, down };

  // back to front
  const planes: Plane[] = [
    { name: "Engine", text: "Which rows, and in what order: your app says", hollow: true, node: <Engine {...sheet} /> },
    {
      name: "Behaviour",
      text: "The browser's own table, and its scopes",
      hollow: true,
      node: <Behaviour {...sheet} />,
    },
    { name: "Core", text: "Named parts, no looks", hollow: true, node: <Core /> },
    { name: "Surface", text: "table.css over data attributes", node: <Surface {...sheet} /> },
  ];

  return (
    <Exploder planes={planes} width={W} height={HEIGHT}>
      <div className="driver">
        <Table.Root>
          <Table.Caption>Specimen finds</Table.Caption>
          <Table.Head>
            <Table.Row>
              <Table.ColumnHeader>Find</Table.ColumnHeader>
              <Table.ColumnHeader data-numeric aria-sort={down ? "descending" : "ascending"}>
                <Table.SortButton onClick={() => setDown(!down)}>Age in years</Table.SortButton>
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {rows.map((row) => (
              <Table.Row key={row.name}>
                <Table.RowHeader>{row.name}</Table.RowHeader>
                <Table.Cell data-numeric>{row.age}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
        <p>Sort it, and every layer follows.</p>
      </div>
    </Exploder>
  );
}
