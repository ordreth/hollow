// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Table } from ".";

test("renders on a server, rows, order and selection included", () => {
  const html = renderToString(
    <Table.Scroller aria-label="Ropes">
      <Table.Root>
        <Table.Caption>Ropes</Table.Caption>
        <Table.Head>
          <Table.Row>
            <Table.ColumnHeader aria-sort="descending">
              <Table.SortButton>Metres</Table.SortButton>
            </Table.ColumnHeader>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          <Table.Row selected>
            <Table.Cell>60</Table.Cell>
          </Table.Row>
        </Table.Body>
      </Table.Root>
    </Table.Scroller>,
  );
  for (const found of ['role="region"', 'tabindex="0"', 'data-part="table-root"', 'aria-sort="descending"'])
    expect(html).toContain(found);
  expect(html).toContain('data-selected=""');
  expect(html).toContain('type="button"');
  // nothing a strict policy would refuse to run
  expect(html).not.toContain("<script");
});
