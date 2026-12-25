// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { ToggleGroup } from ".";

test("renders on a server, with no DOM", () => {
  const html = renderToString(
    <ToggleGroup.Root aria-label="Side" defaultValue={["left"]}>
      <ToggleGroup.Item value="left">Left</ToggleGroup.Item>
      <ToggleGroup.Item value="right">Right</ToggleGroup.Item>
    </ToggleGroup.Root>,
  );
  expect(html).toContain('data-part="toggle-group-root"');
  expect(html).toContain('data-part="toggle-group-item"');
  expect(html).toContain('role="group"');
  expect(html).toContain('aria-pressed="true"');
});
