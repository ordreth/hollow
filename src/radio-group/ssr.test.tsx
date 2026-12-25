// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { RadioGroup } from ".";

test("renders on a server, with the choice and no DOM", () => {
  const html = renderToString(
    <RadioGroup.Root name="plan" defaultValue="free" aria-label="Plan">
      <RadioGroup.Item value="free" aria-label="Free" />
      <RadioGroup.Item value="paid" aria-label="Paid" />
    </RadioGroup.Root>,
  );
  expect(html).toContain('role="radiogroup"');
  expect(html).toContain('data-part="radio-group-root"');
  expect(html.match(/role="radio"/g)).toHaveLength(2);
  expect(html.match(/aria-checked="true"/g)).toHaveLength(1);
  expect(html).toContain('data-part="radio-group-indicator"');
  expect(html).toContain('name="plan"');
});
