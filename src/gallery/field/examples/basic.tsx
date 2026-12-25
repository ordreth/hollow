import { useState } from "react";
import { Field, Form } from "../../../field";
import "../../../field/field.css";

export default function Newsletter() {
  const [sent, setSent] = useState("");
  return (
    <Form<{ email: string }> onFormSubmit={(values) => setSent(`Subscribed: ${values.email}`)}>
      <Field.Root name="email">
        <Field.Label>Email</Field.Label>
        <Field.Input type="email" required placeholder="you@example.com" />
        <Field.Description>One letter a month.</Field.Description>
        <Field.Error match="valueMissing">Say where to send it.</Field.Error>
        <Field.Error match="typeMismatch">That is not an email address yet.</Field.Error>
      </Field.Root>
      <button type="submit">Subscribe</button>
      <output>{sent}</output>
    </Form>
  );
}
