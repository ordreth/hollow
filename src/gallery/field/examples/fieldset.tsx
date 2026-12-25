import { useState } from "react";
import { Field, Fieldset } from "../../../field";

export default function Billing() {
  const [same, setSame] = useState(false);
  return (
    <div>
      <label>
        <input type="checkbox" checked={same} onChange={(event) => setSame(event.target.checked)} /> Bill the delivery
        address
      </label>
      <Fieldset.Root disabled={same}>
        <Fieldset.Legend>Billing address</Fieldset.Legend>
        <Field.Root name="street">
          <Field.Label>Street</Field.Label>
          <Field.Input autoComplete="street-address" />
        </Field.Root>
        <Field.Root name="postcode">
          <Field.Label>Postcode</Field.Label>
          <Field.Input autoComplete="postal-code" />
        </Field.Root>
      </Fieldset.Root>
    </div>
  );
}
