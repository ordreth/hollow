import { useState } from "react";
import { Checkbox } from "../../../checkbox";
import { CheckIcon } from "../../../checkbox/icons";
import "../../../checkbox/checkbox.css";
import { Field, Form } from "../../../field";
import "../../../field/field.css";

export default function Membership() {
  const [joined, setJoined] = useState("");
  return (
    <Form<{ rules: boolean; letter: boolean }>
      onFormSubmit={({ letter }) => setJoined(letter ? "Joined, with the letter." : "Joined.")}
    >
      <Field.Root name="rules">
        {/* the box goes inside its label: a press on the words ticks it too */}
        <Field.Label>
          <Checkbox.Root required indicator={<CheckIcon />} />
          Accept the cave rules
        </Field.Label>
        <Field.Error match="valueMissing">Accept them to join.</Field.Error>
      </Field.Root>
      <Field.Root name="letter">
        <Field.Item>
          <Field.Label>
            <Checkbox.Root defaultChecked indicator={<CheckIcon />} />
            Send me the monthly letter
          </Field.Label>
          <Field.Description>Twelve a year, never more.</Field.Description>
        </Field.Item>
      </Field.Root>
      <button type="submit">Join the club</button>
      <output>{joined}</output>
    </Form>
  );
}
