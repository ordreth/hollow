// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Calendar } from ".";

test("renders on a server, with no DOM: the month and the chosen day", () => {
  const html = renderToString(
    <Calendar
      mode="single"
      month={new Date(2026, 11)}
      today={new Date(2026, 11, 15)}
      selected={new Date(2026, 11, 3)}
    />,
  );
  expect(html).toContain('data-part="calendar-root"');
  expect(html).toContain('aria-label="December 2026"');
  expect(html).toContain("Thursday, December 3, 2026, selected");
});
