import { Field } from "../../../field";
import { PasswordField } from "../../../password-field";

export default function Words() {
  return (
    <Field.Root name="pin">
      <Field.Label>Locker PIN</Field.Label>
      <PasswordField.Root>
        <PasswordField.Group>
          {/* a code of this site alone, which no password manager should fill */}
          <PasswordField.Input inputMode="numeric" autoComplete="off" maxLength={8} />
          {/* words instead of an eye. The name has the word in it, for who speaks to their computer */}
          <PasswordField.Toggle aria-label="Show PIN" icon="Show" revealedIcon="Hide" />
        </PasswordField.Group>
      </PasswordField.Root>
      <Field.Description>Words, or any element, fit where the eye was.</Field.Description>
    </Field.Root>
  );
}
