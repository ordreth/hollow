// @vitest-environment node
import { CSPProvider } from "@base-ui/react/csp-provider";
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { ScrollArea } from ".";

const area = (
  <ScrollArea.Root>
    <ScrollArea.Viewport role="region" aria-label="Log">
      <ScrollArea.Content>Day one</ScrollArea.Content>
    </ScrollArea.Viewport>
    <ScrollArea.Scrollbar>
      <ScrollArea.Thumb />
    </ScrollArea.Scrollbar>
  </ScrollArea.Root>
);

test("renders on a server, with what scrolls in it", () => {
  const html = renderToString(area);
  for (const name of ["root", "viewport", "content"]) expect(html).toContain(`data-part="scroll-area-${name}"`);
  expect(html).toContain("Day one");
});

test("the style element can be turned off there too", () => {
  expect(renderToString(area)).toContain("<style");
  expect(renderToString(<CSPProvider disableStyleElements>{area}</CSPProvider>)).not.toContain("<style");
});
