import { Field, Fieldset, Form } from "@ordreth/hollow/field";
import { RadioGroup } from "@ordreth/hollow/radio-group";
import { useState } from "react";

// only on request: they would slow every other test of the page
function Many() {
  const [many, setMany] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setMany(true)}>
        Radio add many
      </button>
      {many && (
        <RadioGroup.Root aria-label="Radio rows">
          {Array.from({ length: 500 }, (_, index) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: the rows never move
            // biome-ignore lint/a11y/noLabelWithoutControl: the Item is its control
            <label key={index}>
              <RadioGroup.Item value={index} /> Radio row {index}
            </label>
          ))}
        </RadioGroup.Root>
      )}
    </>
  );
}

export default function RadioGroupPart() {
  return (
    <>
      <Form>
        <Field.Root name="radio-plan">
          <Fieldset.Root render={<RadioGroup.Root required />}>
            <Fieldset.Legend>Radio plan</Fieldset.Legend>
            {["Radio free", "Radio paid"].map((name) => (
              <Field.Item key={name}>
                <Field.Label>
                  <RadioGroup.Item value={name} />
                  {name}
                </Field.Label>
                <Field.Description>{name} help</Field.Description>
              </Field.Item>
            ))}
          </Fieldset.Root>
          <Field.Error />
        </Field.Root>
        <button type="submit">Save radio</button>
      </Form>
      <RadioGroup.Root aria-label="Radio own" defaultValue="round">
        {/* biome-ignore lint/a11y/noLabelWithoutControl: the Item is its control */}
        <label>
          <RadioGroup.Item value="round" /> Radio round
        </label>
        {/* biome-ignore lint/a11y/noLabelWithoutControl: the Item is its control */}
        <label>
          <RadioGroup.Item value="square" className="rounded-none" /> Radio square
        </label>
      </RadioGroup.Root>
      <Many />
    </>
  );
}
