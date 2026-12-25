// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Tooltip } from ".";

test("renders on a server: the trigger, and no popup even when open", () => {
  const html = renderToString(
    <Tooltip.Provider>
      <Tooltip.Root defaultOpen>
        <Tooltip.Trigger aria-label="Bold">B</Tooltip.Trigger>
        <Tooltip.Content>Only for a browser</Tooltip.Content>
      </Tooltip.Root>
    </Tooltip.Provider>,
  );
  expect(html).toContain('aria-label="Bold"');
  expect(html).toContain('data-part="tooltip-trigger"');
  expect(html).not.toContain("Only for a browser");
});
