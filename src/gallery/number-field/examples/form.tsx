import { useState } from "react";
import { Field, Form } from "../../../field";
import "../../../field/field.css";
import { NumberField } from "../../../number-field";

export default function Party() {
  const [sent, setSent] = useState("");
  return (
    <Form<{ cavers: number }> onFormSubmit={({ cavers }) => setSent(`Booked for ${cavers}`)}>
      <Field.Root name="cavers" validate={(value) => (Number(value) % 2 ? "Cavers go in pairs." : null)}>
        <Field.Label>Cavers</Field.Label>
        {/* allowOutOfRange: a typed 40 is refused and explained, not quietly turned into 8 */}
        <NumberField.Root min={2} max={8} required allowOutOfRange>
          <NumberField.Group>
            <NumberField.Decrement aria-label="One caver fewer" />
            <NumberField.Input />
            <NumberField.Increment aria-label="One caver more" />
          </NumberField.Group>
        </NumberField.Root>
        <Field.Description>Two to eight.</Field.Description>
        <Field.Error match="valueMissing">Say how many.</Field.Error>
        <Field.Error match="rangeUnderflow">Two at least.</Field.Error>
        <Field.Error match="rangeOverflow">Eight at most.</Field.Error>
        <Field.Error match="customError" />
      </Field.Root>
      <button type="submit">Book the party</button>
      <output>{sent}</output>
    </Form>
  );
}
