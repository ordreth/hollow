import { Checkbox } from "@ordreth/hollow/checkbox";
import { Table } from "@ordreth/hollow/table";
import { SortIcon } from "@ordreth/hollow/table/icons";
import { useState } from "react";

const long = "with_a_very_long_name_that_does_not_fit_on_any_narrow_screen_at_all";
const rows = Array.from({ length: 30 }, (_, index) => index + 1);
const many = Array.from({ length: 1000 }, (_, index) => `Table line ${index}`);

export default function TablePart() {
  const [down, setDown] = useState(false);
  const [all, setAll] = useState(false);
  const plain = [3, 1, 2].toSorted((a, b) => (a - b) * (down ? -1 : 1));
  return (
    <>
      <Table.Root>
        <Table.Caption>Table plain</Table.Caption>
        <Table.Head>
          <Table.Row>
            <Table.ColumnHeader aria-sort={down ? "descending" : "ascending"}>
              <Table.SortButton onClick={() => setDown(!down)}>Table rank</Table.SortButton>
            </Table.ColumnHeader>
            <Table.ColumnHeader>
              <Table.SortButton indicator={<SortIcon />}>Table unsorted</Table.SortButton>
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {plain.map((rank) => (
            <Table.Row key={rank} selected={rank === 2}>
              <Table.RowHeader>{rank}</Table.RowHeader>
              <Table.Cell>rope</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table.Root>
      {/* the app's own classes have to win over the surface */}
      <Table.Root aria-label="Table restyled">
        <Table.Body>
          <Table.Row>
            <Table.Cell className="p-0">tight</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
      <Table.Scroller aria-label="Table wide" className="max-h-48">
        <Table.Root aria-label="Table inside">
          <Table.Head>
            <Table.Row>
              <Table.ColumnHeader>Table pick</Table.ColumnHeader>
              <Table.ColumnHeader>Table first</Table.ColumnHeader>
              <Table.ColumnHeader>Table second</Table.ColumnHeader>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {rows.map((row) => (
              <Table.Row key={row}>
                <Table.Cell>
                  <Checkbox.Root aria-label={`Table tick ${row}`} />
                </Table.Cell>
                <Table.Cell>{long}</Table.Cell>
                <Table.Cell>{row}</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      </Table.Scroller>
      <div dir="rtl">
        <Table.Root aria-label="Table mirrored">
          <Table.Body>
            <Table.Row>
              <Table.RowHeader>name</Table.RowHeader>
              <Table.Cell data-numeric>7</Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
      </div>
      <Table.Root aria-label="Table empty">
        <Table.Body>
          <Table.Row>
            <Table.Empty>Table nothing</Table.Empty>
          </Table.Row>
        </Table.Body>
      </Table.Root>
      <button type="button" onClick={() => setAll(!all)}>
        Table thousand
      </button>
      {all && (
        <Table.Root aria-label="Table long">
          <Table.Body>
            {many.map((line) => (
              <Table.Row key={line}>
                <Table.RowHeader>{line}</Table.RowHeader>
                <Table.Cell>one</Table.Cell>
                <Table.Cell>two</Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
      )}
    </>
  );
}
