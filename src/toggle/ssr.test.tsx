// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Toggle } from ".";

test("renders on a server, with no DOM", () => {
  const html = renderToString(<Toggle defaultPressed>Bold</Toggle>);
  expect(html).toContain('data-part="toggle-root"');
  expect(html).toContain('aria-pressed="true"');
  expect(html).toContain('type="button"');
});
