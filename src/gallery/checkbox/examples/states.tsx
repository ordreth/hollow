import { Checkbox } from "../../../checkbox";
import { CheckIcon } from "../../../checkbox/icons";
import "../../../checkbox/checkbox.css";
import { Field, Fieldset } from "../../../field";
import "../../../field/field.css";

const states = [
  { name: "Left empty", props: {} },
  { name: "Ticked", props: { defaultChecked: true } },
  { name: "Half ticked", props: { indeterminate: true } },
  { name: "Only to read", props: { readOnly: true, defaultChecked: true } },
  { name: "Out of use", props: { disabled: true } },
  { name: "Out of use, ticked", props: { disabled: true, defaultChecked: true } },
];

export default function States() {
  return (
    <>
      {states.map(({ name, props }) => (
        <Field.Root key={name}>
          <Field.Label>
            <Checkbox.Root {...props} indicator={<CheckIcon />} />
            {name}
          </Field.Label>
        </Field.Root>
      ))}
      <Field.Root invalid>
        <Field.Label>
          <Checkbox.Root indicator={<CheckIcon />} />
          Refused
        </Field.Label>
        <Field.Error match>Something is off.</Field.Error>
      </Field.Root>
      {/* a Field inside hears that the Fieldset is disabled, and tells its box */}
      <Fieldset.Root disabled>
        <Fieldset.Legend>Shut for the winter</Fieldset.Legend>
        <Field.Root name="upper">
          <Field.Label>
            <Checkbox.Root defaultChecked indicator={<CheckIcon />} />
            Upper gallery
          </Field.Label>
        </Field.Root>
        <Field.Root name="lower">
          <Field.Label>
            <Checkbox.Root indicator={<CheckIcon />} />
            Lower gallery
          </Field.Label>
        </Field.Root>
      </Fieldset.Root>
    </>
  );
}
