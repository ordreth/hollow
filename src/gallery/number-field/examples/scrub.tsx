import { useState } from "react";
import { Field } from "../../../field";
import "../../../field/field.css";
import { NumberField } from "../../../number-field";
import { ScrubIcon } from "../../../number-field/icons";

export default function Angle() {
  const [angle, setAngle] = useState<number | null>(45);
  return (
    <Field.Root>
      <NumberField.Root value={angle} onValueChange={setAngle} min={0} max={90} locale="en-US">
        {/* drag the label sideways; a press on it without a drag focuses the input */}
        <NumberField.ScrubArea>
          <Field.Label>↔ Angle of the drill</Field.Label>
          <NumberField.ScrubAreaCursor icon={<ScrubIcon />} />
        </NumberField.ScrubArea>
        <NumberField.Input />
      </NumberField.Root>
    </Field.Root>
  );
}
