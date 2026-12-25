import { Field, Fieldset } from "../../../field";
import "../../../field/field.css";
import { Switch } from "../../../switch";
import "../../../switch/switch.css";

const states = [
  { name: "Turned off", props: {} },
  { name: "Turned on", props: { defaultChecked: true } },
  { name: "Only to read", props: { readOnly: true, defaultChecked: true } },
  { name: "Out of use", props: { disabled: true } },
  { name: "Out of use, on", props: { disabled: true, defaultChecked: true } },
];

export default function States() {
  return (
    <>
      {states.map(({ name, props }) => (
        <Field.Root key={name}>
          <Field.Label>
            <Switch.Root {...props}>
              <Switch.Thumb />
            </Switch.Root>
            {name}
          </Field.Label>
        </Field.Root>
      ))}
      <Field.Root invalid>
        <Field.Label>
          <Switch.Root>
            <Switch.Thumb />
          </Switch.Root>
          Refused
        </Field.Label>
        <Field.Error match>The fuse is blown.</Field.Error>
      </Field.Root>
      {/* a Field inside hears that the Fieldset is disabled, and tells its switch */}
      <Fieldset.Root disabled>
        <Fieldset.Legend>Shut for the winter</Fieldset.Legend>
        <Field.Root name="lift">
          <Field.Label>
            <Switch.Root defaultChecked>
              <Switch.Thumb />
            </Switch.Root>
            Ore lift
          </Field.Label>
        </Field.Root>
        <Field.Root name="fan">
          <Field.Label>
            <Switch.Root>
              <Switch.Thumb />
            </Switch.Root>
            Tunnel fan
          </Field.Label>
        </Field.Root>
      </Fieldset.Root>
    </>
  );
}
