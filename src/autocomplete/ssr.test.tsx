// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Autocomplete } from ".";

test("renders on a server, with its text and no DOM", () => {
  const html = renderToString(
    <Autocomplete.Root items={["Português"]} defaultValue="Port" name="language">
      <Autocomplete.InputGroup>
        <Autocomplete.Input aria-label="Language" />
        <Autocomplete.Trigger aria-label="Open" />
      </Autocomplete.InputGroup>
    </Autocomplete.Root>,
  );
  expect(html).toContain('role="combobox"');
  expect(html).toContain('value="Port"');
  expect(html).toContain('name="language"');
});
