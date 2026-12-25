import { Field } from "../../../field";
import "../../../field/field.css";
import { NumberField } from "../../../number-field";
import { MinusIcon, PlusIcon } from "../../../number-field/icons";

export default function Lamps() {
  return (
    <Field.Root>
      <Field.Label>Lamps</Field.Label>
      <NumberField.Root defaultValue={4} min={0}>
        <NumberField.Group>
          <NumberField.Decrement aria-label="One lamp fewer" icon={<MinusIcon />} />
          <NumberField.Input />
          <NumberField.Increment aria-label="One lamp more" icon={<PlusIcon />} />
        </NumberField.Group>
      </NumberField.Root>
    </Field.Root>
  );
}
