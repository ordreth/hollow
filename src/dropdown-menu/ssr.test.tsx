// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { DropdownMenu } from ".";

test("renders on a server: the trigger, and no popup even when open", () => {
  const html = renderToString(
    <DropdownMenu.Root defaultOpen>
      <DropdownMenu.Trigger>Actions</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Only for a browser</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>,
  );
  expect(html).toContain('data-part="dropdown-menu-trigger"');
  expect(html).toContain('aria-haspopup="menu"');
  expect(html).not.toContain("Only for a browser");
});
