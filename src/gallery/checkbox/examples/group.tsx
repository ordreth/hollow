import { useState } from "react";
import { Checkbox } from "../../../checkbox";
import { CheckIcon } from "../../../checkbox/icons";
import "../../../checkbox/checkbox.css";
import { Field, Fieldset, Form } from "../../../field";
import "../../../field/field.css";

const gear = [
  { value: "rope", name: "Rope", about: "Sixty metres." },
  { value: "lamp", name: "Headlamp", about: "Spare cells in the lid." },
  { value: "bag", name: "Dry bag", about: "For what must not swim." },
];

export default function Packing() {
  const [packed, setPacked] = useState("");
  return (
    <Form<{ gear: string[] }> onFormSubmit={(values) => setPacked(`Packed: ${values.gear.join(", ")}.`)}>
      {/* the list is one value, so one rule and one error */}
      <Field.Root name="gear" validate={(value) => ((value as string[]).length ? null : "Take something with you.")}>
        {/* the legend of a Fieldset names the group */}
        <Fieldset.Root render={<Checkbox.Group />}>
          <Fieldset.Legend>What to pack</Fieldset.Legend>
          {gear.map(({ value, name, about }) => (
            <Field.Item key={value}>
              <Field.Label>
                <Checkbox.Root value={value} indicator={<CheckIcon />} />
                {name}
              </Field.Label>
              <Field.Description>{about}</Field.Description>
            </Field.Item>
          ))}
        </Fieldset.Root>
        <Field.Error />
      </Field.Root>
      <button type="submit">Pack it</button>
      <output>{packed}</output>
    </Form>
  );
}
