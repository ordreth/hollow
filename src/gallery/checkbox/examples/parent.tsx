import { useState } from "react";
import { Checkbox } from "../../../checkbox";
import { CheckIcon } from "../../../checkbox/icons";
import "../../../checkbox/checkbox.css";
import { Field, Fieldset } from "../../../field";
import "../../../field/field.css";

const permits = [
  { value: "night", name: "Night dive" },
  { value: "shaft", name: "Deep shaft" },
  { value: "sump", name: "Sump crossing" },
];
const all = permits.map(({ value }) => value);

export default function Permits() {
  const [held, setHeld] = useState(["shaft"]);
  return (
    <Field.Root name="permits">
      {/* allValues is what lets a parent tell all of them from some */}
      <Fieldset.Root render={<Checkbox.Group allValues={all} value={held} onValueChange={setHeld} />}>
        <Fieldset.Legend>Permits</Fieldset.Legend>
        <Field.Item>
          <Field.Label>
            <Checkbox.Root parent indicator={<CheckIcon />} />
            Every permit
          </Field.Label>
        </Field.Item>
        {permits.map(({ value, name }) => (
          <Field.Item key={value} style={{ marginInlineStart: "1.75rem" }}>
            <Field.Label>
              <Checkbox.Root value={value} indicator={<CheckIcon />} />
              {name}
            </Field.Label>
          </Field.Item>
        ))}
      </Fieldset.Root>
      <Field.Description>
        {held.length} of {all.length} held.
      </Field.Description>
    </Field.Root>
  );
}
