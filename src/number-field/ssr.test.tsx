// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { NumberField } from ".";

test("renders on a server, with the number written as the locale says", () => {
  const html = renderToString(
    <NumberField.Root name="price" defaultValue={1234.5} locale="de-DE">
      <NumberField.ScrubArea>
        <span>Price</span>
        <NumberField.ScrubAreaCursor />
      </NumberField.ScrubArea>
      <NumberField.Group>
        <NumberField.Decrement />
        <NumberField.Input />
        <NumberField.Increment />
      </NumberField.Group>
    </NumberField.Root>,
  );
  expect(html).toContain('data-part="number-field-input"');
  expect(html).toContain('value="1.234,5"');
  // what is sent is the number
  expect(html).toContain('value="1234.5"');
  expect(html).toContain('aria-label="Increase"');
  expect(html).not.toContain("<script");
});
