// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { OTPField } from ".";

test("renders on a server, with the code already in its boxes", () => {
  const html = renderToString(
    <OTPField.Root name="code" length={2} defaultValue="42">
      <OTPField.Input />
      <OTPField.Separator />
      <OTPField.Input aria-label="Character 2 of 2" />
    </OTPField.Root>,
  );
  expect(html).toContain('data-part="otp-field-input"');
  expect(html).toContain('value="4"');
  expect(html).toContain('value="2"');
  // what is sent is the whole code
  expect(html).toContain('value="42"');
  expect(html).toContain('autoComplete="one-time-code"');
  expect(html).not.toContain("<script");
});
