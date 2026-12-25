// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Field, Fieldset, Form } from "../field";
import { Checkbox } from ".";
import { CheckIcon } from "./icons";

test("renders on a server, with no DOM", () => {
  const html = renderToString(
    <Form>
      <Field.Root name="gear">
        <Fieldset.Root render={<Checkbox.Group defaultValue={["rope"]} allValues={["rope", "lamp"]} />}>
          <Fieldset.Legend>Gear</Fieldset.Legend>
          <Field.Item>
            <Field.Label>
              <Checkbox.Root parent />
              All
            </Field.Label>
          </Field.Item>
          <Field.Item>
            <Field.Label>
              <Checkbox.Root value="rope" indicator={<CheckIcon />} />
              Rope
            </Field.Label>
          </Field.Item>
        </Fieldset.Root>
      </Field.Root>
    </Form>,
  );
  expect(html).toContain('data-part="checkbox-root"');
  expect(html).toContain("data-checkbox-group");
  expect(html).toContain('aria-checked="mixed"');
  expect(html).toContain('aria-checked="true"');
  expect(html).toContain('data-part="checkbox-indicator"');
});
