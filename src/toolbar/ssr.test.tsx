// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Toolbar } from ".";

test("renders on a server", () => {
  const html = renderToString(
    <Toolbar.Root aria-label="Tools">
      <Toolbar.Group>
        <Toolbar.Button>Cut</Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Separator />
      <Toolbar.Input aria-label="Find" />
      <Toolbar.Link href="#help">Help</Toolbar.Link>
    </Toolbar.Root>,
  );
  for (const part of ["root", "group", "button", "separator", "input", "link"]) {
    expect(html).toContain(`data-part="toolbar-${part}"`);
  }
  expect(html).toContain('role="toolbar"');
  expect(html).not.toContain('tabindex="0"');
});
