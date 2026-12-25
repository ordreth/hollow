import { Checkbox } from "@ordreth/hollow/checkbox";
import { CheckIcon } from "@ordreth/hollow/checkbox/icons";
import { Field, Fieldset, Form } from "@ordreth/hollow/field";
import { Tooltip } from "@ordreth/hollow/tooltip";
import { useState } from "react";

const gear = ["rope", "lamp"];

// only on request: they would slow every other test of the page
function Many() {
  const [many, setMany] = useState(false);
  const values = Array.from({ length: 500 }, (_, index) => `${index}`);
  const [taken, setTaken] = useState<string[]>([]);
  return (
    <>
      <button type="button" onClick={() => setMany(true)}>
        Checkbox add many
      </button>
      {many && (
        <Checkbox.Group aria-label="Checkbox many" allValues={values} value={taken} onValueChange={setTaken}>
          {/* biome-ignore lint/a11y/noLabelWithoutControl: the checkbox inside is the control */}
          <label>
            <Checkbox.Root parent />
            Checkbox every row
          </label>
          {values.map((value) => (
            // biome-ignore lint/a11y/noLabelWithoutControl: the checkbox inside is the control
            <label key={value}>
              <Checkbox.Root value={value} />
              Checkbox row {value}
            </label>
          ))}
        </Checkbox.Group>
      )}
    </>
  );
}

export default function CheckboxPart() {
  const [sent, setSent] = useState("");
  const [taken, setTaken] = useState<string[]>([]);
  return (
    <>
      <Form onFormSubmit={(values) => setSent(JSON.stringify(values))}>
        <Field.Root name="terms">
          <Field.Label>
            <Checkbox.Root required indicator={<CheckIcon />} />
            Checkbox terms
          </Field.Label>
          <Field.Error />
        </Field.Root>
        <Field.Root name="gear">
          <Fieldset.Root render={<Checkbox.Group allValues={gear} value={taken} onValueChange={setTaken} />}>
            <Fieldset.Legend>Checkbox gear</Fieldset.Legend>
            <Field.Item>
              <Field.Label>
                <Checkbox.Root parent />
                Checkbox all gear
              </Field.Label>
            </Field.Item>
            {gear.map((value) => (
              <Field.Item key={value}>
                <Field.Label>
                  <Checkbox.Root value={value} />
                  Checkbox {value}
                </Field.Label>
                <Field.Description>Checkbox about the {value}</Field.Description>
              </Field.Item>
            ))}
          </Fieldset.Root>
        </Field.Root>
        <button type="submit">Save checkbox</button>
        <output>{sent}</output>
      </Form>
      {/* biome-ignore lint/a11y/noLabelWithoutControl: the checkbox inside is the control */}
      <label>
        <Checkbox.Root className="rounded-none" />
        Checkbox restyled
      </label>
      <Checkbox.Root aria-label="Checkbox mixed" indeterminate indicator={<CheckIcon />} />
      <Tooltip.Root>
        <Tooltip.Trigger render={<Checkbox.Root aria-label="Checkbox hinted" />} />
        <Tooltip.Content>Checkbox hint</Tooltip.Content>
      </Tooltip.Root>
      <Fieldset.Root disabled>
        <Fieldset.Legend>Checkbox shut</Fieldset.Legend>
        {/* biome-ignore lint/a11y/noLabelWithoutControl: the checkbox inside is the control */}
        <label>
          <Checkbox.Root />
          Checkbox outside a field
        </label>
      </Fieldset.Root>
      {/* biome-ignore lint/a11y/noLabelWithoutControl: the checkbox inside is the control */}
      <label className="block">
        <Checkbox.Root />
        Checkbox {"long ".repeat(30)}
      </label>
      <Many />
    </>
  );
}
