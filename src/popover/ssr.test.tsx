// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Popover } from ".";

test("renders on a server: the trigger, and no popup even when open", () => {
  const html = renderToString(
    <Popover.Root defaultOpen>
      <Popover.Trigger>Filters</Popover.Trigger>
      <Popover.Content>
        <Popover.Title>Only for a browser</Popover.Title>
      </Popover.Content>
    </Popover.Root>,
  );
  expect(html).toContain('data-part="popover-trigger"');
  expect(html).toContain('aria-haspopup="dialog"');
  expect(html).not.toContain("Only for a browser");
});
