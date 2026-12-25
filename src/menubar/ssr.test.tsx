// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Menubar } from ".";

test("renders on a server: the bar and its words, and no popup even when open", () => {
  const html = renderToString(
    <Menubar.Root aria-label="App">
      <Menubar.Menu defaultOpen>
        <Menubar.Trigger>File</Menubar.Trigger>
        <Menubar.Content>
          <Menubar.Item>Only for a browser</Menubar.Item>
        </Menubar.Content>
      </Menubar.Menu>
    </Menubar.Root>,
  );
  expect(html).toContain('data-part="menubar-root"');
  expect(html).toContain('role="menubar"');
  expect(html).toContain('data-part="menubar-trigger"');
  expect(html).not.toContain("Only for a browser");
});
