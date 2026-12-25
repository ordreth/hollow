// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Button } from ".";

test("renders on a server", () => {
  const html = renderToString(
    <Button leading="+" data-variant="primary">
      Save
    </Button>,
  );
  expect(html).toContain('data-part="button-root"');
  expect(html).toContain('type="button"');
  expect(html).toContain("Save");
});
