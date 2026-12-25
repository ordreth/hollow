import { Field, Fieldset } from "../../../field";
import "../../../field/field.css";
import { OTPField, type RootProps } from "../../../otp-field";
import "../../../otp-field/otp-field.css";

function Boxes({ name, ...props }: Omit<RootProps, "length"> & { name: string }) {
  return (
    <OTPField.Root length={4} {...props}>
      <OTPField.Input />
      {[2, 3, 4].map((place) => (
        <OTPField.Input key={place} aria-label={`${name}, character ${place} of 4`} />
      ))}
    </OTPField.Root>
  );
}

function One({ name, ...props }: Omit<RootProps, "length"> & { name: string }) {
  return (
    <Field.Root>
      <Field.Label>{name}</Field.Label>
      <Boxes name={name} {...props} />
    </Field.Root>
  );
}

export default function States() {
  return (
    <>
      <One name="Empty" />
      <One name="Half way" defaultValue="16" />
      <One name="Complete" defaultValue="1618" />
      <One name="Read only" defaultValue="1414" readOnly />
      <One name="Disabled" defaultValue="1732" disabled />
      <Field.Root invalid>
        <Field.Label>Invalid</Field.Label>
        <Boxes name="Invalid" defaultValue="0000" />
        <Field.Error match>No such code.</Field.Error>
      </Field.Root>
      {/* a Field takes the word of the Fieldset around it */}
      <Fieldset.Root disabled>
        <Fieldset.Legend>Closed section</Fieldset.Legend>
        <One name="In a disabled group" defaultValue="22" />
      </Fieldset.Root>
    </>
  );
}
