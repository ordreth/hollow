import { Combobox } from "@ordreth/hollow/combobox";
import { Field, Fieldset, Form } from "@ordreth/hollow/field";
import { Select } from "@ordreth/hollow/select";
import { useState } from "react";

const options = ["Alpha", "Beta"];

// only on request: they would slow every other test of the page
function Many() {
  const [many, setMany] = useState(false);
  return (
    <Form>
      <button type="button" onClick={() => setMany(true)}>
        Field add many
      </button>
      {many &&
        Array.from({ length: 500 }, (_, index) => (
          // biome-ignore lint/suspicious/noArrayIndexKey: the rows never move
          <Field.Root key={index} name={`many-${index}`}>
            <Field.Label>Field row {index}</Field.Label>
            <Field.Input required />
            <Field.Error />
          </Field.Root>
        ))}
      {many && <button type="submit">Field check many</button>}
    </Form>
  );
}

export default function FieldPart() {
  return (
    <>
      <Form>
        <Fieldset.Root>
          <Fieldset.Legend>Field group</Fieldset.Legend>
          <Field.Root name="email">
            <Field.Label>Field email</Field.Label>
            <Field.Input type="email" required />
            <Field.Description>Field help</Field.Description>
            <Field.Error />
          </Field.Root>
          <Field.Root name="notes">
            <Field.Label>Field notes</Field.Label>
            <Field.Textarea className="rounded-none" />
          </Field.Root>
          <Field.Root name="pick">
            <Field.Label nativeLabel={false} render={<div />}>
              Field pick
            </Field.Label>
            <Select.Root required>
              <Select.Trigger>
                <Select.Value />
              </Select.Trigger>
              <Select.Content>
                {options.map((value) => (
                  <Select.Item key={value} value={value}>
                    {value}
                  </Select.Item>
                ))}
              </Select.Content>
            </Select.Root>
          </Field.Root>
          <Field.Root name="find">
            <Field.Label>Field find</Field.Label>
            <Combobox.Root items={options} required>
              <Combobox.Input />
              <Combobox.Content>
                <Combobox.List>
                  {(value: string) => (
                    <Combobox.Item key={value} value={value}>
                      {value}
                    </Combobox.Item>
                  )}
                </Combobox.List>
              </Combobox.Content>
            </Combobox.Root>
          </Field.Root>
        </Fieldset.Root>
        <button type="submit">Save field</button>
      </Form>
      <Many />
    </>
  );
}
