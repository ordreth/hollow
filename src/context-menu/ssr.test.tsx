// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { ContextMenu } from ".";

test("renders on a server: the area, and no popup even when open", () => {
  const html = renderToString(
    <ContextMenu.Root defaultOpen>
      <ContextMenu.Trigger>Area</ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item>Only for a browser</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu.Root>,
  );
  expect(html).toContain('data-part="context-menu-trigger"');
  expect(html).toContain('tabindex="0"');
  expect(html).not.toContain("Only for a browser");
});
