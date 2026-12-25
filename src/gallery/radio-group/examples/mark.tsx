import { Field, Fieldset } from "../../../field";
import { RadioGroup } from "../../../radio-group";
import { CheckIcon } from "../../../radio-group/icons";
import "../../../field/field.css";
import "../../../radio-group/radio-group.css";

export default function Helmet() {
  return (
    <Field.Root name="helmet">
      <Fieldset.Root render={<RadioGroup.Root defaultValue="Medium" />}>
        <Fieldset.Legend>Helmet size</Fieldset.Legend>
        {["Small", "Medium", "Large"].map((name) => (
          <Field.Item key={name}>
            <Field.Label>
              <RadioGroup.Item value={name} indicator={<CheckIcon strokeWidth={3} />} />
              {name}
            </Field.Label>
          </Field.Item>
        ))}
      </Fieldset.Root>
    </Field.Root>
  );
}
