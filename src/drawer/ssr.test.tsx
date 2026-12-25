// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Drawer } from ".";

test("renders on a server: the trigger and the page, and nothing of the closed popup", () => {
  const html = renderToString(
    <Drawer.Provider>
      <Drawer.Indent>
        <Drawer.Root>
          <Drawer.Trigger>Filters</Drawer.Trigger>
          <Drawer.Content>
            <Drawer.Title>Filter the list</Drawer.Title>
          </Drawer.Content>
        </Drawer.Root>
      </Drawer.Indent>
    </Drawer.Provider>,
  );
  expect(html).toContain('data-part="drawer-trigger"');
  expect(html).toContain('data-part="drawer-indent"');
  expect(html).toContain('aria-haspopup="dialog"');
  expect(html).not.toContain("Filter the list");
});
