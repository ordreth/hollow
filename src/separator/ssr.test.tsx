// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Separator } from ".";

test("renders on a server, with no DOM", () => {
  const html = renderToString(<Separator orientation="vertical" />);
  expect(html).toContain('data-part="separator-root"');
  expect(html).toContain('role="separator"');
  expect(html).toContain('aria-orientation="vertical"');
});
