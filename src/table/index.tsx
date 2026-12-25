"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Button as BaseButton } from "@base-ui/react/button";
import { useRender } from "@base-ui/react/use-render";
import type { JSX, ReactElement, ReactNode, Ref } from "react";

// A table is the browser's own: native elements, so a screen reader walks rows and columns by itself. Which rows
// there are, in what order and which are selected is the app's to say, with a table engine or without one. This file
// only names the parts: no styles and nothing optional may be imported here.

// useRender runs on a server too: there it takes no ref and so calls no hook of React's
function useElement<Tag extends keyof JSX.IntrinsicElements>(
  tag: Tag,
  { render, ref, ...props }: useRender.ComponentProps<Tag>,
  own: Record<string, unknown>,
): ReactElement {
  return useRender({ defaultTagName: tag, render, ref: ref as Ref<Element>, props: { ...own, ...props } });
}

export type ScrollerProps = useRender.ComponentProps<"div">;

/**
 * Around a table that may be wider, or taller, than its place. It is a region with a Tab stop, so that the arrow
 * keys scroll it: name it, with aria-labelledby (the id of the Caption) or aria-label.
 */
function Scroller(props: ScrollerProps): ReactElement {
  // by hand: Base UI's ScrollArea would hide the browser's scrollbars, and scrolling itself needs no script
  return useElement("div", props, { role: "region", tabIndex: 0, "data-part": "table-scroller" });
}

export type RootProps = useRender.ComponentProps<"table">;

/** The table itself. Give it a Caption, or an aria-label. */
function Root(props: RootProps): ReactElement {
  return useElement("table", props, { "data-part": "table-root" });
}

export type CaptionProps = useRender.ComponentProps<"caption">;

/** The name of the table. The first thing inside Root. */
function Caption(props: CaptionProps): ReactElement {
  return useElement("caption", props, { "data-part": "table-caption" });
}

export type HeadProps = useRender.ComponentProps<"thead">;

function Head(props: HeadProps): ReactElement {
  return useElement("thead", props, { "data-part": "table-head" });
}

export type BodyProps = useRender.ComponentProps<"tbody">;

function Body(props: BodyProps): ReactElement {
  return useElement("tbody", props, { "data-part": "table-body" });
}

export type FootProps = useRender.ComponentProps<"tfoot">;

function Foot(props: FootProps): ReactElement {
  return useElement("tfoot", props, { "data-part": "table-foot" });
}

export type RowProps = useRender.ComponentProps<"tr"> & {
  /** Marks the row for the stylesheet. It says nothing to a screen reader: the checkbox in the row does. */
  selected?: boolean;
};

function Row({ selected, ...props }: RowProps): ReactElement {
  // no aria-selected: it belongs to a grid, with a keyboard of its own, and screen readers pass it by in a table
  return useElement("tr", props, { "data-part": "table-row", "data-selected": selected ? "" : undefined });
}

export type ColumnHeaderProps = useRender.ComponentProps<"th">;

/** The heading of a column. On the one the rows are sorted by, say how with `aria-sort`. */
function ColumnHeader(props: ColumnHeaderProps): ReactElement {
  return useElement("th", props, { scope: "col", "data-part": "table-column-header" });
}

export type RowHeaderProps = useRender.ComponentProps<"th">;

/** The cell that names its row. */
function RowHeader(props: RowHeaderProps): ReactElement {
  return useElement("th", props, { scope: "row", "data-part": "table-row-header" });
}

export type CellProps = useRender.ComponentProps<"td">;

function Cell(props: CellProps): ReactElement {
  return useElement("td", props, { "data-part": "table-cell" });
}

export type EmptyProps = useRender.ComponentProps<"td">;

/** What a body with no rows says: the one cell of a Row, with `colSpan` as wide as the table. */
function Empty(props: EmptyProps): ReactElement {
  return useElement("td", props, { "data-part": "table-empty" });
}

export type SortButtonProps = BaseButton.Props & {
  /** The sign of the order. Decorative. table.css draws one without it, and turns yours round when descending. */
  indicator?: ReactNode;
};

/** In a ColumnHeader, to sort by that column. It only reports the press: the order is the app's. */
function SortButton({ indicator, children, ...props }: SortButtonProps): ReactElement {
  return (
    // the surface hangs on data-table-sort: a trigger that renders this puts its own data-part over ours
    <BaseButton data-table-sort="" data-part="table-sort-button" {...props}>
      {children}
      <span data-part="table-sort-indicator" aria-hidden="true">
        {indicator}
      </span>
    </BaseButton>
  );
}

export const Table: {
  Scroller: typeof Scroller;
  Root: typeof Root;
  Caption: typeof Caption;
  Head: typeof Head;
  Body: typeof Body;
  Foot: typeof Foot;
  Row: typeof Row;
  ColumnHeader: typeof ColumnHeader;
  RowHeader: typeof RowHeader;
  Cell: typeof Cell;
  Empty: typeof Empty;
  SortButton: typeof SortButton;
} = { Scroller, Root, Caption, Head, Body, Foot, Row, ColumnHeader, RowHeader, Cell, Empty, SortButton };
