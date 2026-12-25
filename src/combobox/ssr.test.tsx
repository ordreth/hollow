// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Combobox } from ".";

test("renders on a server, with the value's label and no DOM", () => {
  const html = renderToString(
    <Combobox.Root
      items={[{ value: "pt", label: "Português" }]}
      defaultValue={{ value: "pt", label: "Português" }}
      name="language"
    >
      <Combobox.InputGroup>
        <Combobox.Input aria-label="Language" />
        <Combobox.Trigger aria-label="Open" />
      </Combobox.InputGroup>
    </Combobox.Root>,
  );
  expect(html).toContain('role="combobox"');
  expect(html).toContain('value="Português"');
  expect(html).toContain('name="language"');
});
