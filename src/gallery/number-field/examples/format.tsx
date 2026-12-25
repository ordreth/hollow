import { useState } from "react";
import { Field } from "../../../field";
import "../../../field/field.css";
import { NumberField } from "../../../number-field";

export default function Price() {
  const [price, setPrice] = useState<number | null>(1234.5);
  return (
    <div>
      {/* locale writes and reads it the Brazilian way: a comma before the cents. step="any" lets the cents be sent */}
      <Field.Root>
        <Field.Label>Price in reais</Field.Label>
        <NumberField.Root
          value={price}
          onValueChange={setPrice}
          min={0}
          step="any"
          locale="pt-BR"
          format={{ style: "currency", currency: "BRL" }}
        >
          <NumberField.Input />
        </NumberField.Root>
      </Field.Root>
      <Field.Root>
        <Field.Label>Humidity</Field.Label>
        <NumberField.Root defaultValue={0.85} min={0} max={1} step={0.01} locale="en-US" format={{ style: "percent" }}>
          <NumberField.Input />
        </NumberField.Root>
      </Field.Root>
      <p>The number itself: {price ?? "none"}</p>
    </div>
  );
}
