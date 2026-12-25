import { useState } from "react";
import { Field, Form } from "../../../field";
import { PasswordField } from "../../../password-field";

const marks = [/.{12}/, /[a-z]/i, /\d/, /[^a-z\d]/i];

export default function Choosing() {
  // only the score is kept: the password stays in the input
  const [score, setScore] = useState(0);
  const [done, setDone] = useState("");
  return (
    <Form onFormSubmit={() => setDone("Lock changed.")}>
      <Field.Root name="chosen">
        <Field.Label>A new password</Field.Label>
        <PasswordField.Root>
          <PasswordField.Group>
            {/* "new-password": a password manager offers to make one */}
            <PasswordField.Input
              autoComplete="new-password"
              required
              minLength={12}
              onValueChange={(value) => setScore(marks.filter((mark) => mark.test(value)).length)}
            />
            <PasswordField.Toggle aria-label="Show the new password" />
          </PasswordField.Group>
        </PasswordField.Root>
        <Field.Description>Twelve characters or more. A sentence is easy to keep.</Field.Description>
        <Field.Error match="valueMissing">Choose one.</Field.Error>
        <Field.Error match="tooShort">Twelve characters or more.</Field.Error>
      </Field.Root>
      <meter aria-label="Strength of the new password" min={0} max={4} low={2} high={3} optimum={4} value={score} />
      <button type="submit">Change the lock</button>
      <output>{done}</output>
    </Form>
  );
}
