import { Field } from "../../../field";
import "../../../field/field.css";
import { NumberField } from "../../../number-field";

export default function Rope() {
  return (
    <Field.Root>
      <Field.Label>Rope in metres</Field.Label>
      <NumberField.Root defaultValue={50} min={0} max={60} step={5} largeStep={20} snapOnStep>
        <NumberField.Group>
          <NumberField.Decrement aria-label="Less rope" />
          <NumberField.Input />
          <NumberField.Increment aria-label="More rope" />
        </NumberField.Group>
      </NumberField.Root>
      <Field.Description>Five at a time, sixty at most.</Field.Description>
    </Field.Root>
  );
}
