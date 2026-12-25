// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Meter } from ".";

test("renders on a server, already filled to its value", () => {
  const html = renderToString(
    <Meter.Root value={25} aria-label="Storage">
      <Meter.Value />
      <Meter.Track>
        <Meter.Indicator />
      </Meter.Track>
    </Meter.Root>,
  );
  expect(html).toContain('data-part="meter-indicator"');
  expect(html).toContain('aria-valuenow="25"');
  expect(html).toContain("width:25%");
  // nothing a strict policy would refuse to run
  expect(html).not.toContain("<script");
});
