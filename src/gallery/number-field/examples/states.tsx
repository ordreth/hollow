import { Field, Fieldset } from "../../../field";
import "../../../field/field.css";
import { NumberField, type RootProps } from "../../../number-field";

function Box({ name }: { name: string }) {
  return (
    <NumberField.Group>
      <NumberField.Decrement aria-label={`Less, ${name}`} />
      <NumberField.Input />
      <NumberField.Increment aria-label={`More, ${name}`} />
    </NumberField.Group>
  );
}

function One({ name, ...props }: RootProps & { name: string }) {
  return (
    <Field.Root>
      <Field.Label>{name}</Field.Label>
      <NumberField.Root {...props}>
        <Box name={name.toLowerCase()} />
      </NumberField.Root>
    </Field.Root>
  );
}

export default function States() {
  return (
    <>
      <One name="Nothing yet" />
      <One name="At the largest" defaultValue={10} max={10} />
      <One name="Read only" defaultValue={7} readOnly />
      <One name="Disabled" defaultValue={3} disabled />
      <Field.Root invalid>
        <Field.Label>Invalid</Field.Label>
        <NumberField.Root defaultValue={12}>
          <Box name="invalid" />
        </NumberField.Root>
        <Field.Error match>Too deep.</Field.Error>
      </Field.Root>
      {/* a Field takes the word of the Fieldset around it */}
      <Fieldset.Root disabled>
        <Fieldset.Legend>Closed section</Fieldset.Legend>
        <One name="In a disabled group" defaultValue={5} />
      </Fieldset.Root>
    </>
  );
}
