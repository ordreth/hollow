import { useState } from "react";
import { Table } from "../../table";
import "../../button/button.css";
import "../../checkbox/checkbox.css";
import "../../field/field.css";
import "../../table/table.css";
import "./demo.css";
import type { ComponentDoc } from "../doc";
import { published } from "../published";
import { Anatomy } from "./Anatomy";
import Ropes from "./examples/basic";
import basicSource from "./examples/basic.tsx?raw";
import Camps from "./examples/by-hand";
import byHandSource from "./examples/by-hand.tsx?raw";
import Finds from "./examples/filtering";
import filteringSource from "./examples/filtering.tsx?raw";
import Log from "./examples/pages";
import pagesSource from "./examples/pages.tsx?raw";
import Team from "./examples/selection";
import selectionSource from "./examples/selection.tsx?raw";
import Caves from "./examples/sorting";
import sortingSource from "./examples/sorting.tsx?raw";
import States from "./examples/states";
import statesSource from "./examples/states.tsx?raw";
import Levels from "./examples/wide";
import wideSource from "./examples/wide.tsx?raw";
import { Playground } from "./Playground";

const knots = ["Bowline", "Clove hitch", "Figure of eight", "Prusik", "Alpine butterfly", "Italian hitch", "Munter"];

function KeyboardSpecimen() {
  const [down, setDown] = useState(false);
  return (
    <div className="table-specimen">
      <Table.Scroller aria-label="Keyboard practice">
        <Table.Root aria-label="Knots">
          <Table.Head>
            <Table.Row>
              <Table.ColumnHeader aria-sort={down ? "descending" : "ascending"}>
                <Table.SortButton onClick={() => setDown(!down)}>Knot</Table.SortButton>
              </Table.ColumnHeader>
              <Table.ColumnHeader>What it is tied for</Table.ColumnHeader>
            </Table.Row>
          </Table.Head>
          <Table.Body>
            {knots
              .toSorted((a, b) => a.localeCompare(b) * (down ? -1 : 1))
              .map((knot) => (
                <Table.Row key={knot}>
                  <Table.RowHeader>{knot}</Table.RowHeader>
                  <Table.Cell>Holding on, a long way down</Table.Cell>
                </Table.Row>
              ))}
          </Table.Body>
        </Table.Root>
      </Table.Scroller>
    </div>
  );
}

export const doc: ComponentDoc = {
  importCode: `import { Table } from "@ordreth/hollow/table";
// only if you want it
import "@ordreth/hollow/table/table.css";`,
  Anatomy,
  Playground,
  playgroundText: "Sort it, tick a row, empty it, turn it around, and take the code with you.",
  examples: [
    {
      id: "basic",
      title: "Rows and columns",
      text: "The caption names the table. The cell that names a row is a RowHeader.",
      Demo: Ropes,
      source: published(basicSource),
    },
    {
      id: "by-hand",
      title: "Sorted by hand",
      text: "No engine needed for a few rows: you sort them, aria-sort says how.",
      Demo: Camps,
      source: published(byHandSource),
    },
    {
      id: "sorting",
      title: "Sorting with TanStack Table",
      text: "The engine orders the rows, the parts show them. A press, again, and once more: as they came.",
      Demo: Caves,
      source: published(sortingSource),
    },
    {
      id: "filtering",
      title: "Filtering",
      text: "A Field sets the engine's filter. Empty says when nothing is left, and a count says it aloud.",
      Demo: Finds,
      source: published(filteringSource),
    },
    {
      id: "selection",
      title: "Selecting rows",
      text: "A Checkbox says which rows are chosen; selected only paints them.",
      Demo: Team,
      source: published(selectionSource),
    },
    {
      id: "pages",
      title: "In pages",
      text: "The engine slices the rows; two Buttons move between them.",
      Demo: Log,
      source: published(pagesSource),
    },
    {
      id: "wide",
      title: "Wider than its place",
      text: "A Scroller takes the focus, so the arrow keys reach every column. With a max-height the head stays.",
      Demo: Levels,
      source: published(wideSource),
      wide: true,
    },
    {
      id: "states",
      title: "Every state",
      text: "No rows, a button that cannot sort, and right to left.",
      Demo: States,
      source: published(statesSource),
      wide: true,
    },
  ],
  keys: [
    { caps: ["Tab"], match: ["Tab"], does: "Stop on the scroller, then on what can be pressed in the table" },
    { caps: ["Enter", "Space"], match: ["Enter", " "], does: "On a sort button, change the order" },
    { caps: ["←", "→"], match: ["ArrowLeft", "ArrowRight"], does: "Scroll to the columns out of sight" },
    { caps: ["↑", "↓"], match: ["ArrowUp", "ArrowDown"], does: "Scroll the rows, under a max-height" },
    { caps: ["PgDn", "PgUp"], match: ["PageDown", "PageUp"], does: "Scroll a screenful" },
    { caps: ["Home", "End"], match: ["Home", "End"], does: "Go to the first or the last row" },
  ],
  Keyboard: KeyboardSpecimen,
  api: [
    {
      part: "Table.Scroller",
      text: "A region around a table that may not fit, with a Tab stop. Leave it out when the table always fits.",
      props: [
        ["aria-labelledby, aria-label", "string", "Its name. Give one: a region without a name is not announced."],
      ],
    },
    {
      part: "Table.Root, Table.Caption",
      text: "The table element and its name. A caption is the first thing inside; without one, give Root an aria-label.",
      props: [],
    },
    {
      part: "Table.Head, Table.Body, Table.Foot",
      text: "The thead, tbody and tfoot. In a Scroller the head stays on top while the rows pass under it.",
      props: [],
    },
    {
      part: "Table.Row",
      text: "A tr.",
      props: [["selected", "boolean", "Paints the row. The checkbox in it is what says it is selected."]],
    },
    {
      part: "Table.ColumnHeader, Table.RowHeader",
      text: "The th of a column, and the cell that names its row. Their scope is set for you.",
      props: [["aria-sort", '"ascending" | "descending"', "On the column the rows are sorted by, and on no other."]],
    },
    {
      part: "Table.Cell, Table.Empty",
      text: "A td, and the one that says a body has no rows.",
      props: [["colSpan", "number", "On Empty, as many columns as there are."]],
    },
    {
      part: "Table.SortButton",
      text: "Base UI's Button, in a ColumnHeader. It reports the press; you change the order.",
      props: [
        ["indicator", "ReactNode", "Your own sign, such as SortIcon from table/icons. Turned round when descending."],
        ["disabled", "boolean", "For a column that cannot be sorted right now."],
      ],
    },
  ],
  attributes: [
    [
      "data-part",
      "Always: table-scroller, table-root, table-caption, table-head, table-body, table-foot, table-row, table-column-header, table-row-header, table-cell, table-empty, table-sort-button, table-sort-indicator",
    ],
    ["data-selected", "On a row that is selected"],
    ["data-numeric", "Yours, on a column of numbers: they end-align and their digits line up"],
    ["data-table-sort, data-disabled", "On a sort button"],
  ],
};
