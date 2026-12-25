import { useState } from "react";
import { Field } from "../../../field";
import "../../../field/field.css";
import { OTPField } from "../../../otp-field";
import "../../../otp-field/otp-field.css";

export default function Pin() {
  const [shown, setShown] = useState(false);
  return (
    <Field.Root>
      <Field.Label>Locker PIN</Field.Label>
      {/* not a code that was sent to anyone: nothing should fill it in */}
      <OTPField.Root length={4} mask={!shown} autoComplete="off" defaultValue="2718">
        <OTPField.Input />
        {[2, 3, 4].map((place) => (
          <OTPField.Input key={place} aria-label={`Locker PIN, character ${place} of 4`} />
        ))}
      </OTPField.Root>
      <button type="button" className="otp-field-peek" aria-pressed={shown} onClick={() => setShown(!shown)}>
        Show the PIN
      </button>
    </Field.Root>
  );
}
