import { useState } from "react";
import { Field, Fieldset } from "../../../field";
import { RadioGroup } from "../../../radio-group";
import "../../../field/field.css";
import "../../../radio-group/radio-group.css";

export default function Newsletter() {
  const [guest, setGuest] = useState(false);
  return (
    <div>
      <label>
        <input type="checkbox" checked={guest} onChange={(event) => setGuest(event.target.checked)} /> Visit as a guest
      </label>
      {/* around the Field, so the Field knows */}
      <Fieldset.Root disabled={guest}>
        <Fieldset.Legend>Account</Fieldset.Legend>
        <Field.Root name="news">
          <Fieldset.Root render={<RadioGroup.Root defaultValue="Monthly" />}>
            <Fieldset.Legend>Newsletter</Fieldset.Legend>
            {["Weekly", "Monthly"].map((name) => (
              <Field.Item key={name}>
                <Field.Label>
                  <RadioGroup.Item value={name} />
                  {name}
                </Field.Label>
              </Field.Item>
            ))}
          </Fieldset.Root>
        </Field.Root>
      </Fieldset.Root>
    </div>
  );
}
