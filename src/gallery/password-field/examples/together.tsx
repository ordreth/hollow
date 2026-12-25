import { useState } from "react";
import { Field, Form } from "../../../field";
import { PasswordField } from "../../../password-field";

export default function Twice() {
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState("");
  const one = (
    name: string,
    label: string,
    check?: (value: unknown, values: Record<string, unknown>) => string | null,
  ) => (
    <Field.Root name={name} validate={check}>
      <Field.Label>{label}</Field.Label>
      {/* one answer for both, so either toggle shows and hides the two */}
      <PasswordField.Root revealed={revealed} onRevealedChange={setRevealed}>
        <PasswordField.Group>
          <PasswordField.Input autoComplete="new-password" required />
          <PasswordField.Toggle aria-label={`Show both, from ${label.toLowerCase()}`} />
        </PasswordField.Group>
      </PasswordField.Root>
      <Field.Error />
    </Field.Root>
  );
  return (
    <Form onFormSubmit={() => setDone("They match.")}>
      {one("first", "Passphrase")}
      {one("second", "Passphrase again", (value, values) => (value === values.first ? null : "The two differ."))}
      <button type="submit">Compare</button>
      <output>{done}</output>
    </Form>
  );
}
