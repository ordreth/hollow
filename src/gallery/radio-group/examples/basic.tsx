import { useState } from "react";
import { Field, Fieldset, Form } from "../../../field";
import { RadioGroup } from "../../../radio-group";
import "../../../field/field.css";
import "../../../radio-group/radio-group.css";

const passes = [
  ["Day pass", "One visit, with a guide."],
  ["Season", "Any day until the floods."],
  ["Lifetime", "Yours, and then your heir's."],
] as const;

export default function Membership() {
  const [joined, setJoined] = useState("");
  return (
    <Form<{ pass: string }> onFormSubmit={({ pass }) => setJoined(`Joined: ${pass}`)}>
      <Field.Root name="pass">
        {/* the group is the fieldset, so the legend names it */}
        <Fieldset.Root render={<RadioGroup.Root required />}>
          <Fieldset.Legend>Membership</Fieldset.Legend>
          {passes.map(([name, help]) => (
            // an Item per choice: a label and a description of its own
            <Field.Item key={name}>
              <Field.Label>
                <RadioGroup.Item value={name} />
                {name}
              </Field.Label>
              <Field.Description>{help}</Field.Description>
            </Field.Item>
          ))}
        </Fieldset.Root>
        <Field.Error match="valueMissing">Pick a pass.</Field.Error>
      </Field.Root>
      <button type="submit">Join the club</button>
      <output>{joined}</output>
    </Form>
  );
}
