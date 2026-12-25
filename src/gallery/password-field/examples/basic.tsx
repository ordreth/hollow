import { useState } from "react";
import { Field, Form } from "../../../field";
import "../../../field/field.css";
import { PasswordField } from "../../../password-field";
import { HideIcon, ShowIcon } from "../../../password-field/icons";
import "../../../password-field/password-field.css";

export default function SignIn() {
  const [sent, setSent] = useState("");
  return (
    // the password itself is left out of what is shown
    <Form<{ caver: string; password: string }> onFormSubmit={({ caver }) => setSent(`Signed in, ${caver}.`)}>
      <Field.Root name="caver">
        <Field.Label>Caver name</Field.Label>
        <Field.Input required autoComplete="username" autoCapitalize="off" spellCheck={false} />
        <Field.Error match="valueMissing">Say who you are.</Field.Error>
      </Field.Root>
      <Field.Root name="password">
        <Field.Label>Password</Field.Label>
        <PasswordField.Root>
          <PasswordField.Group>
            <PasswordField.Input required />
            <PasswordField.Toggle aria-label="Show password" icon={<ShowIcon />} revealedIcon={<HideIcon />} />
          </PasswordField.Group>
        </PasswordField.Root>
        <Field.Error match="valueMissing">The gate needs a password.</Field.Error>
      </Field.Root>
      <button type="submit">Sign in</button>
      <output>{sent}</output>
    </Form>
  );
}
