import { Field, Fieldset } from "../../../field";
import { PasswordField } from "../../../password-field";

const width = { width: "14rem" };

function Box({ name }: { name: string }) {
  return (
    <PasswordField.Group>
      <PasswordField.Input autoComplete="off" defaultValue="stalactite" />
      <PasswordField.Toggle aria-label={`Reveal, ${name}`} />
    </PasswordField.Group>
  );
}

export default function States() {
  return (
    <>
      <Field.Root style={width}>
        <Field.Label>Hidden</Field.Label>
        <PasswordField.Root>
          <Box name="hidden" />
        </PasswordField.Root>
      </Field.Root>
      <Field.Root style={width}>
        <Field.Label>Shown</Field.Label>
        <PasswordField.Root defaultRevealed>
          <Box name="shown" />
        </PasswordField.Root>
      </Field.Root>
      <Field.Root style={width} disabled>
        <Field.Label>Disabled alone</Field.Label>
        <PasswordField.Root>
          <Box name="disabled alone" />
        </PasswordField.Root>
      </Field.Root>
      <Fieldset.Root disabled style={width}>
        <Fieldset.Legend>A closed group</Fieldset.Legend>
        <Field.Root>
          <Field.Label>In a disabled group</Field.Label>
          <PasswordField.Root>
            <Box name="in a disabled group" />
          </PasswordField.Root>
        </Field.Root>
      </Fieldset.Root>
      <Field.Root style={width} invalid>
        <Field.Label>Invalid</Field.Label>
        <PasswordField.Root>
          <Box name="invalid" />
        </PasswordField.Root>
        <Field.Error match>That is not the one.</Field.Error>
      </Field.Root>
    </>
  );
}
