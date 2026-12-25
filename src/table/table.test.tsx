import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createRef } from "react";
import { afterEach, expect, test, vi } from "vitest";
import { type RootProps, Table } from ".";
import { SortIcon } from "./icons";

afterEach(cleanup);

function Ropes(props: RootProps) {
  return (
    <Table.Root {...props}>
      <Table.Caption>Ropes</Table.Caption>
      <Table.Head>
        <Table.Row>
          <Table.ColumnHeader aria-sort="ascending">Name</Table.ColumnHeader>
          <Table.ColumnHeader>Metres</Table.ColumnHeader>
        </Table.Row>
      </Table.Head>
      <Table.Body>
        <Table.Row selected>
          <Table.RowHeader>Static</Table.RowHeader>
          <Table.Cell>60</Table.Cell>
        </Table.Row>
      </Table.Body>
      <Table.Foot>
        <Table.Row>
          <Table.RowHeader>All</Table.RowHeader>
          <Table.Cell>60</Table.Cell>
        </Table.Row>
      </Table.Foot>
    </Table.Root>
  );
}

const part = (name: string) => document.querySelector<HTMLElement>(`[data-part="table-${name}"]`);

test("the core alone is a native table with its parts named", () => {
  render(<Ropes />);
  expect(screen.getByRole("table", { name: "Ropes" }).tagName).toBe("TABLE");
  const tags = {
    root: "TABLE",
    caption: "CAPTION",
    head: "THEAD",
    body: "TBODY",
    foot: "TFOOT",
    row: "TR",
    "column-header": "TH",
    "row-header": "TH",
    cell: "TD",
  };
  for (const [name, tag] of Object.entries(tags)) expect(part(name)?.tagName, name).toBe(tag);
  expect(screen.getByRole("columnheader", { name: "Name" }).getAttribute("scope")).toBe("col");
  expect(screen.getByRole("columnheader", { name: "Name" }).getAttribute("aria-sort")).toBe("ascending");
  expect(screen.getByRole("columnheader", { name: "Metres" }).hasAttribute("aria-sort")).toBe(false);
  expect(screen.getByRole("rowheader", { name: "Static" }).getAttribute("scope")).toBe("row");
});

test("a selected row is marked for the stylesheet and nothing else", () => {
  render(<Ropes />);
  const row = part("body")?.firstElementChild;
  expect(row?.getAttribute("data-selected")).toBe("");
  expect(row?.hasAttribute("aria-selected")).toBe(false);
  expect(part("row")?.hasAttribute("data-selected")).toBe(false);
});

test("the scroller is a named region that takes the focus", () => {
  render(
    <Table.Scroller aria-label="Ropes, scrolls">
      <Ropes />
    </Table.Scroller>,
  );
  const region = screen.getByRole("region", { name: "Ropes, scrolls" });
  expect(region.getAttribute("data-part")).toBe("table-scroller");
  expect(region.tabIndex).toBe(0);
});

test("the sort button reports the press and holds the sign as decoration", () => {
  const sort = vi.fn();
  render(
    <Table.Root aria-label="Ropes">
      <Table.Head>
        <Table.Row>
          <Table.ColumnHeader>
            <Table.SortButton onClick={sort} indicator={<SortIcon />}>
              Name
            </Table.SortButton>
          </Table.ColumnHeader>
          <Table.ColumnHeader>
            <Table.SortButton onClick={sort} disabled>
              Metres
            </Table.SortButton>
          </Table.ColumnHeader>
        </Table.Row>
      </Table.Head>
    </Table.Root>,
  );
  const button = screen.getByRole("button", { name: "Name" });
  expect(button.getAttribute("type")).toBe("button");
  expect(part("sort-indicator")?.getAttribute("aria-hidden")).toBe("true");
  expect(part("sort-indicator")?.querySelector("svg")).not.toBeNull();
  fireEvent.click(button);
  fireEvent.click(screen.getByRole("button", { name: "Metres" }));
  expect(sort).toHaveBeenCalledTimes(1);
});

test("an empty body says so in one cell, as wide as told", () => {
  render(
    <Table.Root aria-label="Ropes">
      <Table.Body>
        <Table.Row>
          <Table.Empty colSpan={3}>No ropes</Table.Empty>
        </Table.Row>
      </Table.Body>
    </Table.Root>,
  );
  const cell = screen.getByRole("cell", { name: "No ropes" }) as HTMLTableCellElement;
  expect(cell.getAttribute("data-part")).toBe("table-empty");
  expect(cell.colSpan).toBe(3);
});

test("props, ref and render reach the element", () => {
  const ref = createRef<HTMLTableElement>();
  const cell = createRef<HTMLTableCellElement>();
  const press = vi.fn();
  render(
    <Table.Root ref={ref} className="mine" aria-label="Alone" dir="rtl">
      <Table.Body>
        <Table.Row onClick={press} render={<tr className="own" />}>
          <Table.Cell ref={cell} render={(props) => <td {...props} data-mine="" />}>
            one
          </Table.Cell>
          <Table.ColumnHeader scope="colgroup">two</Table.ColumnHeader>
        </Table.Row>
      </Table.Body>
    </Table.Root>,
  );
  expect(ref.current).toBe(screen.getByRole("table", { name: "Alone" }));
  expect(ref.current?.className).toBe("mine");
  expect(ref.current?.dir).toBe("rtl");
  expect(part("row")?.className).toBe("own");
  expect(cell.current?.hasAttribute("data-mine")).toBe(true);
  expect(cell.current?.getAttribute("data-part")).toBe("table-cell");
  expect(part("column-header")?.getAttribute("scope")).toBe("colgroup");
  fireEvent.click(screen.getByRole("cell", { name: "one" }));
  expect(press).toHaveBeenCalledTimes(1);
});
