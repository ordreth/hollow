// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Field, Fieldset, Form } from ".";

test("renders on a server, with no DOM", () => {
  const html = renderToString(
    <Form>
      <Fieldset.Root>
        <Fieldset.Legend>About you</Fieldset.Legend>
        <Field.Root name="notes">
          <Field.Label>Notes</Field.Label>
          <Field.Textarea defaultValue="Hello" />
          <Field.Description>Anything.</Field.Description>
        </Field.Root>
        <Field.Root name="email">
          <Field.Label>Email</Field.Label>
          <Field.Input type="email" />
          <Field.Item>One</Field.Item>
        </Field.Root>
      </Fieldset.Root>
    </Form>,
  );
  expect(html).toContain('data-part="form-root"');
  expect(html).toContain(">Hello</textarea>");
  expect(html).toContain('type="email"');
  expect(html).toContain('data-part="field-item"');
  expect(html).toContain('name="notes"');
});
