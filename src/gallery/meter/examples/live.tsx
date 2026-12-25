import { useState } from "react";
import { Field } from "../../../field";
import "../../../field/field.css";
import { Meter } from "../../../meter";

export default function Message() {
  const [text, setText] = useState("Back before dark.");
  return (
    <div style={{ display: "grid", gap: "0.75rem", width: "14rem" }}>
      <Field.Root name="message">
        <Field.Label>Message</Field.Label>
        <Field.Textarea rows={3} maxLength={120} value={text} onValueChange={setText} />
      </Field.Root>
      <Meter.Root value={text.length} max={120} format={{}} getAriaValueText={(used) => `${used} of 120`}>
        <Meter.Label>Room used</Meter.Label>
        <Meter.Value>{(used) => `${used} of 120`}</Meter.Value>
        <Meter.Track>
          <Meter.Indicator />
        </Meter.Track>
      </Meter.Root>
    </div>
  );
}
