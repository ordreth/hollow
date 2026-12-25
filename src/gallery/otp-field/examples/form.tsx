import { useState } from "react";
import { Field, Form } from "../../../field";
import "../../../field/field.css";
import { OTPField } from "../../../otp-field";
import "../../../otp-field/otp-field.css";

export default function Gate() {
  const [log, setLog] = useState("");
  // a wrong code is refused by the form, as a server would
  return (
    <Form<{ gate: string }> onFormSubmit={({ gate }) => setLog(`The gate opens for ${gate}.`)}>
      <Field.Root name="gate" validate={(code) => (code === "000000" ? "That code has run out." : null)}>
        <Field.Label>Gate code</Field.Label>
        {/* autoSubmit sends the form with the last character */}
        <OTPField.Root length={6} required autoSubmit>
          <OTPField.Input />
          {[2, 3, 4, 5, 6].map((place) => (
            <OTPField.Input key={place} aria-label={`Gate code, character ${place} of 6`} />
          ))}
        </OTPField.Root>
        <Field.Error match="valueMissing">Enter the code.</Field.Error>
        <Field.Error match="patternMismatch">The code has six digits.</Field.Error>
        <Field.Error match="customError" />
      </Field.Root>
      <button type="submit">Open the gate</button>
      <output>{log}</output>
    </Form>
  );
}
