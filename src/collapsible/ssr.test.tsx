// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Collapsible } from ".";
import { ChevronIcon } from "./icons";

test("renders on a server, with no DOM", () => {
  const html = renderToString(
    <Collapsible.Root defaultOpen>
      <Collapsible.Trigger icon={<ChevronIcon />}>Log</Collapsible.Trigger>
      <Collapsible.Content>Two ropes.</Collapsible.Content>
    </Collapsible.Root>,
  );
  expect(html).toContain('data-part="collapsible-root"');
  expect(html).toContain('data-part="collapsible-icon"');
  expect(html).toContain('aria-expanded="true"');
  expect(html).toContain("Two ropes.");
});
