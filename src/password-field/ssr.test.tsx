// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Field, Form } from "../field";
import { PasswordField } from ".";
import { HideIcon, ShowIcon } from "./icons";

test("renders on a server, with no DOM, and is sent hidden even when it starts shown", () => {
  const html = renderToString(
    <Form>
      <Field.Root name="secret">
        <Field.Label>Secret</Field.Label>
        <PasswordField.Root defaultRevealed>
          <PasswordField.Group>
            <PasswordField.Input />
            <PasswordField.Toggle aria-label="Show secret" icon={<ShowIcon />} revealedIcon={<HideIcon />} />
          </PasswordField.Group>
        </PasswordField.Root>
      </Field.Root>
    </Form>,
  );
  expect(html).toContain('data-part="password-field-group"');
  expect(html).toContain('data-part="password-field-input"');
  expect(html).toContain('data-part="password-field-toggle"');
  expect(html).toContain('type="password"');
  expect(html).toContain('autoComplete="current-password"');
  expect(html).toContain('aria-pressed="true"');
});
