import { useState } from "react";
import { Field } from "../../../field";
import "../../../field/field.css";
import { OTPField } from "../../../otp-field";
import "../../../otp-field/otp-field.css";

export default function Lamp() {
  const [code, setCode] = useState("");
  return (
    <Field.Root>
      <Field.Label>Lamp code</Field.Label>
      <OTPField.Root length={6} value={code} onValueChange={setCode}>
        <OTPField.Input />
        {/* the first box takes the label's name: the others need their own */}
        {[2, 3, 4, 5, 6].map((place) => (
          <OTPField.Input key={place} aria-label={`Lamp code, character ${place} of 6`} />
        ))}
      </OTPField.Root>
      <Field.Description>
        Six digits, stamped under the handle. <output>{6 - code.length} to go.</output>
      </Field.Description>
    </Field.Root>
  );
}
