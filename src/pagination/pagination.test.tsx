import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { type ComponentProps, createRef, useState } from "react";
import { afterEach, expect, test, vi } from "vitest";
import { Pagination, pageRange } from ".";

afterEach(cleanup);

const button = (name: string) => screen.getByRole("button", { name });
const link = (name: string) => screen.getByRole("link", { name });
const attributes = (element: Element, ...names: string[]) => names.map((name) => element.getAttribute(name));

test("the core alone is a named landmark with a list, and every part is named", () => {
  const { container } = render(
    <Pagination.Root>
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Link href="?page=1" current>
            1
          </Pagination.Link>
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Ellipsis />
        </Pagination.Item>
        <Pagination.Item>
          <Pagination.Button>9</Pagination.Button>
        </Pagination.Item>
      </Pagination.List>
    </Pagination.Root>,
  );
  const nav = screen.getByRole("navigation", { name: "Pagination" });
  expect(nav.tagName).toBe("NAV");
  expect(screen.getByRole("list").tagName).toBe("UL");
  expect(screen.getAllByRole("listitem")).toHaveLength(3);
  for (const [element, part] of [
    [nav, "root"],
    [screen.getByRole("list"), "list"],
    [screen.getAllByRole("listitem")[0], "item"],
    [link("1"), "link"],
    [button("9"), "button"],
    [screen.getByRole("img", { name: "More pages" }), "ellipsis"],
  ] as const) {
    expect(element?.getAttribute("data-part")).toBe(`pagination-${part}`);
  }
  expect(attributes(link("1"), "aria-current", "data-current", "href")).toEqual(["page", "", "?page=1"]);
  expect(attributes(button("9"), "aria-current", "data-current", "type")).toEqual([null, null, "button"]);
  expect(container.querySelector("[style], [class]")).toBeNull();
});

test("the app's own names win, and render changes the elements", () => {
  const ref = createRef<HTMLAnchorElement>();
  render(
    <Pagination.Root aria-label="Páginas" render={<div />}>
      <Pagination.List render={<ol />}>
        <Pagination.Item>
          <Pagination.Link
            ref={ref}
            href="#a"
            className="mine"
            render={(props, state) => <a {...props}>{`made, current ${state.current}`}</a>}
          />
          <Pagination.Ellipsis aria-label="Mais páginas">⋯</Pagination.Ellipsis>
        </Pagination.Item>
      </Pagination.List>
    </Pagination.Root>,
  );
  expect(screen.getByLabelText("Páginas").tagName).toBe("DIV");
  expect(screen.getByRole("list").tagName).toBe("OL");
  const made = link("made, current false");
  expect(attributes(made, "class", "href")).toEqual(["mine", "#a"]);
  expect(ref.current).toBe(made);
  expect(screen.getByRole("img", { name: "Mais páginas" }).textContent).toBe("⋯");
});

/** What a router's link looks like: it takes `to`, and writes the address itself. */
function RouterLink({ to, ...props }: { to: string } & ComponentProps<"a">) {
  return <a {...props} href={to} />;
}

test("a router's link is rendered with what the part adds, and left out when disabled", () => {
  const clicked = vi.fn((event) => event.preventDefault());
  render(
    <>
      <Pagination.Link current onClick={clicked} render={<RouterLink to="/poems/2" />}>
        Second
      </Pagination.Link>
      <Pagination.Link disabled onClick={clicked} href="/poems/0" render={<RouterLink to="/poems/0" />}>
        Before the first
      </Pagination.Link>
    </>,
  );
  expect(attributes(link("Second"), "href", "aria-current", "data-part")).toEqual([
    "/poems/2",
    "page",
    "pagination-link",
  ]);
  const off = link("Before the first");
  expect(attributes(off, "href", "aria-disabled", "data-disabled", "tabindex")).toEqual([null, "true", "", "-1"]);
  fireEvent.click(off);
  expect(clicked).not.toHaveBeenCalled();
  fireEvent.click(link("Second"));
  expect(clicked).toHaveBeenCalledOnce();
});

function Turner() {
  const [page, setPage] = useState(1);
  return (
    <>
      <Pagination.Button disabled={page === 2} onClick={() => setPage(page + 1)}>
        Next
      </Pagination.Button>
      <Pagination.Button disabled focusableWhenDisabled={false}>
        Gone
      </Pagination.Button>
      <output>{page}</output>
    </>
  );
}

test("a disabled button keeps the focus and does nothing, unless asked to let go", () => {
  render(<Turner />);
  button("Next").focus();
  fireEvent.click(button("Next"));
  fireEvent.click(button("Next"));
  expect(screen.getByRole("status").textContent).toBe("2");
  expect(document.activeElement).toBe(button("Next"));
  expect(attributes(button("Next"), "aria-disabled", "data-disabled", "disabled")).toEqual(["true", "", null]);
  expect(button("Gone").hasAttribute("disabled")).toBe(true);
});

test("the slots are decoration, before and after the label", () => {
  render(
    <Pagination.Button leading={<b>‹</b>} icon={<b>›</b>}>
      Middle
    </Pagination.Button>,
  );
  const control = button("Middle");
  expect(control.textContent).toBe("‹Middle›");
  for (const part of ["leading", "icon"]) {
    expect(control.querySelector(`[data-part="pagination-${part}"]`)?.getAttribute("aria-hidden")).toBe("true");
  }
});

const shown = (...args: Parameters<typeof pageRange>) =>
  pageRange(...args)
    .map((item) => (typeof item === "number" ? item : "…"))
    .join(" ");

test("pageRange: a short list is whole, a long one keeps the ends and the current page", () => {
  expect(shown(1, 0)).toBe("");
  expect(shown(1, 1)).toBe("1");
  expect(shown(3, 7)).toBe("1 2 3 4 5 6 7");
  expect(shown(1, 8)).toBe("1 2 3 4 5 … 8");
  expect(shown(4, 8)).toBe("1 2 3 4 5 … 8");
  expect(shown(5, 8)).toBe("1 … 4 5 6 7 8");
  expect(shown(1, 20)).toBe("1 2 3 4 5 … 20");
  expect(shown(5, 20)).toBe("1 … 4 5 6 … 20");
  expect(shown(16, 20)).toBe("1 … 15 16 17 … 20");
  expect(shown(17, 20)).toBe("1 … 16 17 18 19 20");
  expect(shown(20, 20)).toBe("1 … 16 17 18 19 20");
  expect(pageRange(10, 20)).toEqual([1, "start-ellipsis", 9, 10, 11, "end-ellipsis", 20]);
  expect(shown(10, 20, 0)).toBe("1 … 10 … 20");
  expect(shown(1, 20, 0)).toBe("1 2 3 … 20");
  expect(shown(10, 20, 2)).toBe("1 … 8 9 10 11 12 … 20");
  expect(shown(1, 20, Number.POSITIVE_INFINITY).split(" ")).toHaveLength(20);
});

test("pageRange: what cannot be a page or a count does no harm", () => {
  expect(shown(0, 20)).toBe(shown(1, 20));
  expect(shown(-4, 20)).toBe(shown(1, 20));
  expect(shown(99, 20)).toBe(shown(20, 20));
  expect(shown(Number.NaN, 20)).toBe(shown(1, 20));
  expect(shown(5.9, 20.9)).toBe(shown(5, 20));
  expect(shown(5, 20, -1)).toBe(shown(5, 20, 0));
  expect(shown(5, 20, Number.NaN)).toBe(shown(5, 20, 0));
  for (const count of [-3, Number.NaN, Number.POSITIVE_INFINITY]) expect(pageRange(1, count)).toEqual([]);
});

test("pageRange: on every page it is as long, in order, and hides two pages or more at each ellipsis", () => {
  for (const siblings of [0, 1, 2, 3]) {
    for (let count = 1; count <= 30; count += 1) {
      for (let page = 1; page <= count; page += 1) {
        const range = pageRange(page, count, siblings);
        const at = `${page} of ${count}, ${siblings}`;
        expect(range, at).toHaveLength(Math.min(count, 2 * siblings + 5));
        expect(new Set(range).size, at).toBe(range.length);
        for (let near = page - siblings; near <= page + siblings; near += 1) {
          if (near >= 1 && near <= count) expect(range, at).toContain(near);
        }
        expect([range[0], range.at(-1)], at).toEqual([1, count]);
        range.forEach((item, index) => {
          if (index === 0) return;
          const before = range[index - 1];
          if (typeof item !== "number") expect(Number(range[index + 1]) - Number(before), at).toBeGreaterThan(2);
          else if (typeof before === "number") expect(item - before, at).toBe(1);
        });
      }
    }
  }
});
