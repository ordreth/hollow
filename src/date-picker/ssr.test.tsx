// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { DatePicker } from ".";

test("renders on a server: the trigger with its date, the form's input, and no calendar even when open", () => {
  const html = renderToString(
    <DatePicker.Root name="sailing" defaultValue={new Date(2026, 11, 3)} defaultOpen>
      <DatePicker.Trigger>
        <DatePicker.Value />
      </DatePicker.Trigger>
      <DatePicker.Content>
        <DatePicker.Calendar />
      </DatePicker.Content>
    </DatePicker.Root>,
  );
  expect(html).toContain('data-part="date-picker-trigger"');
  expect(html).toContain('aria-haspopup="dialog"');
  expect(html).toContain("December 3, 2026");
  expect(html).toContain('name="sailing"');
  expect(html).toContain('value="2026-12-03"');
  expect(html).not.toContain("calendar-root");
});
