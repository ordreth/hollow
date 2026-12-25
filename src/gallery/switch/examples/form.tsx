import { useState } from "react";
import { Field, Form } from "../../../field";
import "../../../field/field.css";
import { Switch } from "../../../switch";
import "../../../switch/switch.css";

export default function Descent() {
  const [logged, setLogged] = useState("");
  // onFormSubmit hands over each switch as true or false
  return (
    <Form<{ line: boolean; night: boolean }>
      onFormSubmit={({ line, night }) =>
        setLogged(`Line clipped: ${line ? "yes" : "no"}. Night crew: ${night ? "called" : "asleep"}.`)
      }
    >
      <Field.Root name="line">
        {/* inside its label, a press on the words turns it too */}
        <Field.Label>
          <Switch.Root required>
            <Switch.Thumb />
          </Switch.Root>
          My safety line is clipped
        </Field.Label>
        <Field.Error match="valueMissing">Clip it before going down.</Field.Error>
      </Field.Root>
      <Field.Root name="night">
        <Field.Label>
          <Switch.Root>
            <Switch.Thumb />
          </Switch.Root>
          Call the night crew
        </Field.Label>
        <Field.Description>They wake only if asked.</Field.Description>
      </Field.Root>
      <button type="submit">Start the descent</button>
      <output>{logged}</output>
    </Form>
  );
}
