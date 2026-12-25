import { useState } from "react";
import { Field, Form } from "../../../field";
import "../../../field/field.css";
import { Slider } from "../../../slider";

export default function Expedition() {
  const [sent, setSent] = useState("");
  return (
    <Form<{ hours: number }> onFormSubmit={({ hours }) => setSent(`Booked for ${hours} h`)}>
      <Field.Root name="hours" validate={(value) => (Number(value) > 8 ? "Eight hours at most." : null)}>
        <Slider.Root defaultValue={10} min={1} max={12}>
          <Slider.Label>Hours underground</Slider.Label>
          <Slider.Value />
          <Slider.Control>
            <Slider.Track>
              <Slider.Indicator />
              <Slider.Thumb />
            </Slider.Track>
          </Slider.Control>
        </Slider.Root>
        <Field.Description>Lamps last eight.</Field.Description>
        <Field.Error />
      </Field.Root>
      <button type="submit">Book the descent</button>
      <output>{sent}</output>
    </Form>
  );
}
