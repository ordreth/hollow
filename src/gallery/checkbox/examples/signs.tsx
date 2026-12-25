import { Heart, Star } from "lucide-react";
import { Checkbox } from "../../../checkbox";
import "../../../checkbox/checkbox.css";
import { Field, Fieldset } from "../../../field";
import "../../../field/field.css";

export default function Signs() {
  return (
    <Fieldset.Root>
      <Fieldset.Legend>Signs of your own</Fieldset.Legend>
      <Field.Root name="star">
        <Field.Label>
          <Checkbox.Root defaultChecked indicator={<Star size="1em" fill="currentColor" />} />
          Star this cave
        </Field.Label>
      </Field.Root>
      <Field.Root name="love">
        <Field.Label>
          <Checkbox.Root
            defaultChecked
            indicator={<Heart size="1em" fill="currentColor" />}
            style={{ borderRadius: "50%" }}
          />
          Love this cave
        </Field.Label>
      </Field.Root>
      {/* no sign given: checkbox.css draws the tick */}
      <Field.Root name="save">
        <Field.Label>
          <Checkbox.Root />
          Save it for later
        </Field.Label>
      </Field.Root>
    </Fieldset.Root>
  );
}
