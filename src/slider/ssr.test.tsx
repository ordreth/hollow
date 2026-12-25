// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Slider } from ".";

test("renders on a server, with each thumb of a range at its value", () => {
  const html = renderToString(
    <Slider.Root defaultValue={[25, 75]} name="price">
      <Slider.Label>Price</Slider.Label>
      <Slider.Value />
      <Slider.Control>
        <Slider.Track>
          <Slider.Indicator />
          <Slider.Thumb index={0} aria-label="From" />
          <Slider.Thumb index={1} aria-label="To" />
        </Slider.Track>
      </Slider.Control>
    </Slider.Root>,
  );
  expect(html).toContain('data-part="slider-thumb"');
  expect(html).toContain("25 – 75");
  expect(html).toContain('aria-valuenow="75"');
  expect(html).toContain("inset-inline-start:25%");
  // the default alignment needs no script in the page, which a strict policy would refuse
  expect(html).not.toContain("<script");
});
