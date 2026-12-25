import { useState } from "react";
import { Field, Fieldset } from "../../../field";
import { RadioGroup } from "../../../radio-group";
import "../../../field/field.css";
import "../../../radio-group/radio-group.css";

const ways = {
  "By mule": "Six days, and it bites.",
  "By balloon": "One day, if the wind agrees.",
  "By tunnel": "Three days, in the dark.",
};
type Way = keyof typeof ways;

export default function Delivery() {
  const [way, setWay] = useState<Way>("By mule");
  return (
    <Field.Root>
      <Fieldset.Root render={<RadioGroup.Root value={way} onValueChange={(next) => setWay(next as Way)} />}>
        <Fieldset.Legend>Delivery</Fieldset.Legend>
        {Object.keys(ways).map((name) => (
          <Field.Item key={name}>
            <Field.Label>
              <RadioGroup.Item value={name} />
              {name}
            </Field.Label>
          </Field.Item>
        ))}
      </Fieldset.Root>
      <output>{ways[way]}</output>
    </Field.Root>
  );
}
