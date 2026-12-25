// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Progress } from ".";

test("renders on a server, already filled to its value", () => {
  const html = renderToString(
    <Progress.Root value={25} aria-label="Upload">
      <Progress.Value />
      <Progress.Track>
        <Progress.Indicator />
      </Progress.Track>
    </Progress.Root>,
  );
  expect(html).toContain('data-part="progress-indicator"');
  expect(html).toContain('aria-valuenow="25"');
  expect(html).toContain("width:25%");
  // nothing a strict policy would refuse to run
  expect(html).not.toContain("<script");
});
