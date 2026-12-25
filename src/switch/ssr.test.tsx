// @vitest-environment node
import { renderToString } from "react-dom/server";
import { expect, test } from "vitest";
import { Field, Form } from "../field";
import { Switch } from ".";
import { CheckIcon } from "./icons";

test("renders on a server, with no DOM", () => {
  const html = renderToString(
    <Form>
      <Field.Root name="lamp">
        <Field.Label>
          <Switch.Root defaultChecked>
            <Switch.Thumb>
              <CheckIcon />
            </Switch.Thumb>
          </Switch.Root>
          Lamp
        </Field.Label>
      </Field.Root>
    </Form>,
  );
  expect(html).toContain('data-part="switch-root"');
  expect(html).toContain('data-part="switch-thumb"');
  expect(html).toContain('role="switch"');
  expect(html).toContain('aria-checked="true"');
});
