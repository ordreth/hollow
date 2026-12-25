// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Pagination, pageRange } from ".";
import { NextIcon, PreviousIcon } from "./icons";

test("renders on a server, links with their addresses", () => {
  const html = renderToString(
    <Pagination.Root>
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Link disabled href="?page=0" aria-label="Previous page" leading={<PreviousIcon />} />
        </Pagination.Item>
        {pageRange(1, 9).map((item) => (
          <Pagination.Item key={item}>
            {typeof item === "number" ? (
              <Pagination.Link current={item === 1} href={`?page=${item}`}>
                {item}
              </Pagination.Link>
            ) : (
              <Pagination.Ellipsis />
            )}
          </Pagination.Item>
        ))}
        <Pagination.Item>
          <Pagination.Button aria-label="Next page" icon={<NextIcon />} />
        </Pagination.Item>
      </Pagination.List>
    </Pagination.Root>,
  );
  for (const part of ["root", "list", "item", "link", "button", "ellipsis", "leading", "icon"]) {
    expect(html).toContain(`data-part="pagination-${part}"`);
  }
  expect(html).toContain('<nav data-part="pagination-root" aria-label="Pagination">');
  expect(html).toContain('href="?page=2"');
  expect(html).not.toContain('href="?page=0"');
  expect(html.match(/aria-current="page"/g)).toHaveLength(1);
});
