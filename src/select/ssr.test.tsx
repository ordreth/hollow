// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Select } from ".";

test("renders on a server, with the value's label and no DOM", () => {
  const html = renderToString(
    <Select.Root items={[{ value: "pt", label: "Português" }]} defaultValue="pt" name="language">
      <Select.Trigger aria-label="Language">
        <Select.Value />
      </Select.Trigger>
    </Select.Root>,
  );
  expect(html).toContain('role="combobox"');
  expect(html).toContain("Português");
  expect(html).toContain('name="language"');
});
