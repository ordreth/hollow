"use no memo"; // the compiler's memo is a hook, and a server component that imports this file cannot run one

import { Button as Base } from "@base-ui/react/button";
import { useRender } from "@base-ui/react/use-render";
import type { ReactElement, ReactNode } from "react";

// Which page is current, and how it changes, are the app's: its router, its server or its table. This file names the
// parts, marks the current one and says which numbers to show: no styles and nothing optional may be imported here.
// Base UI has no pagination: a `nav`, a list, real links, and its Button.

export type RootProps = useRender.ComponentProps<"nav">;

/** The landmark, named "Pagination". A second one on the same page, or another language, takes its own aria-label. */
function Root({ render, ...props }: RootProps): ReactElement {
  return useRender({
    defaultTagName: "nav",
    render,
    props: { "data-part": "pagination-root", "aria-label": "Pagination", ...props },
  });
}

export type ListProps = useRender.ComponentProps<"ul">;

function List({ render, ...props }: ListProps): ReactElement {
  return useRender({ defaultTagName: "ul", render, props: { "data-part": "pagination-list", ...props } });
}

export type ItemProps = useRender.ComponentProps<"li">;

function Item({ render, ...props }: ItemProps): ReactElement {
  return useRender({ defaultTagName: "li", render, props: { "data-part": "pagination-item", ...props } });
}

type Slots = {
  /** The page shown now: it gets `aria-current="page"`. */
  current?: boolean;
  /** A sign before the label. Decorative. */
  leading?: ReactNode;
  /** A sign after the label. Decorative: a control with nothing else takes an aria-label. */
  icon?: ReactNode;
};

const sign = (part: string, node: ReactNode) =>
  node && (
    <span data-part={part} aria-hidden="true">
      {node}
    </span>
  );

const inside = ({ leading, icon }: Slots, children: ReactNode) => (
  <>
    {sign("pagination-leading", leading)}
    {children}
    {sign("pagination-icon", icon)}
  </>
);

export type LinkState = { current: boolean; disabled: boolean };

export type LinkProps = useRender.ComponentProps<"a", LinkState> &
  Slots & {
    /** Nowhere to go, as before the first page: a link with no href, and a router's `render` is left out. */
    disabled?: boolean;
  };

/** A link to a page. `render` makes it the link of a router. */
function Link({ current = false, disabled = false, leading, icon, children, render, ...props }: LinkProps) {
  return useRender({
    defaultTagName: "a",
    // a router's element would bring its own address back
    render: disabled ? undefined : render,
    state: { current, disabled },
    props: {
      "data-part": "pagination-link",
      "aria-current": current ? "page" : undefined,
      ...props,
      children: inside({ leading, icon }, children),
      // -1 keeps the focus on a link that runs out while it has it, and Tab passes it by
      ...(disabled && { role: "link", "aria-disabled": true, href: undefined, onClick: undefined, tabIndex: -1 }),
    },
  });
}

export type ButtonProps = Base.Props & Slots;

/** For a page held in state. Disabled, it keeps the focus: "Next" does not lose it on the last page. */
function Button({ current, leading, icon, children, ...props }: ButtonProps): ReactElement {
  return (
    <Base
      data-part="pagination-button"
      data-current={current ? "" : undefined}
      aria-current={current ? "page" : undefined}
      focusableWhenDisabled
      {...props}
    >
      {inside({ leading, icon }, children)}
    </Base>
  );
}

export type EllipsisProps = useRender.ComponentProps<"span">;

/** Stands for the pages left out. Read as "More pages"; another language takes its own aria-label. */
function Ellipsis({ render, ...props }: EllipsisProps): ReactElement {
  return useRender({
    defaultTagName: "span",
    render,
    // an image, so that a name is allowed on it: the sign alone is read as nothing, or as "dot dot dot"
    props: { "data-part": "pagination-ellipsis", role: "img", "aria-label": "More pages", children: "…", ...props },
  });
}

export const Pagination: {
  Root: typeof Root;
  List: typeof List;
  Item: typeof Item;
  Link: typeof Link;
  Button: typeof Button;
  Ellipsis: typeof Ellipsis;
} = { Root, List, Item, Link, Button, Ellipsis };

/** A page number, or where numbers are left out. Each is different from the others in its list, so it can be a key. */
export type PageRangeItem = number | "start-ellipsis" | "end-ellipsis";

const run = (from: number, to: number) => Array.from({ length: to - from + 1 }, (_, index) => from + index);

/**
 * The page numbers to show: the first, the last, the current one with `siblings` on each side, and an ellipsis where
 * two or more are left out. The list is as long on every page, so the controls do not move. Pages start at 1.
 */
export function pageRange(page: number, count: number, siblings = 1): PageRangeItem[] {
  // a count of items divided by a page size of 0 is not finite
  const total = Number.isFinite(count) ? Math.trunc(count) : 0;
  const beside = Math.max(0, Math.trunc(siblings) || 0);
  // the two ends, the current page, its siblings and two places for an ellipsis
  if (total <= 2 * beside + 5) return run(1, Math.max(0, total));
  // a page number often comes from a URL: anything can be in it
  const current = Math.min(Math.max(Math.trunc(page) || 1, 1), total);
  // near an end, numbers take the place of its ellipsis
  if (current <= beside + 3) return [...run(1, 2 * beside + 3), "end-ellipsis", total];
  if (current >= total - beside - 2) return [1, "start-ellipsis", ...run(total - 2 * beside - 2, total)];
  return [1, "start-ellipsis", ...run(current - beside, current + beside), "end-ellipsis", total];
}
